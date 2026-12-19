import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { once } from 'node:events'
import net from 'node:net'
import { Pool } from 'pg'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

const startupTimeoutMs = 30_000
let server
let baseUrl
let databasePool

function getDatabaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL

  const envFile = readFileSync('.env.development', 'utf8')
  const match = envFile.match(/^DATABASE_URL=(.+)$/m)
  if (!match)
    throw new Error('DATABASE_URL não definida no ambiente ou .env.development')
  return match[1]
}

async function getAvailablePort() {
  const listener = net.createServer()
  listener.listen(0, '127.0.0.1')
  await once(listener, 'listening')
  const { port } = listener.address()
  await new Promise((resolve, reject) =>
    listener.close((error) => (error ? reject(error) : resolve())),
  )
  return port
}

async function waitForServer(url) {
  const deadline = Date.now() + startupTimeoutMs

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`next start encerrou com código ${server.exitCode}`)
    }

    try {
      await fetch(url)
      return
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250))
    }
  }

  throw new Error(`Servidor não iniciou em ${startupTimeoutMs}ms`)
}

describe('build e respostas HTTP da aplicação', () => {
  beforeAll(async () => {
    const databaseUrl = getDatabaseUrl()
    databasePool = new Pool({ connectionString: databaseUrl })
    await databasePool.query('SELECT 1')
    execFileSync('npm', ['run', 'build'], { stdio: 'inherit' })

    const port = await getAvailablePort()
    baseUrl = `http://127.0.0.1:${port}`
    server = spawn(
      process.execPath,
      ['node_modules/next/dist/bin/next', 'start', '-p', String(port)],
      { stdio: 'inherit', env: { ...process.env, DATABASE_URL: databaseUrl } },
    )

    await waitForServer(baseUrl)
  }, 180_000)

  afterAll(async () => {
    await databasePool?.end()
    if (!server || server.exitCode !== null) return

    server.kill('SIGTERM')
    await Promise.race([
      once(server, 'exit'),
      new Promise((resolve) => setTimeout(resolve, 5_000)),
    ])
    if (server.exitCode === null) server.kill('SIGKILL')
  })

  it('serve a home com status 200 e o texto “Em construção”', async () => {
    const response = await fetch(baseUrl)
    const html = await response.text()

    expect(response.status).toBe(200)
    expect(html).toContain('<p class="eyebrow">Em construção</p>')
  })

  it('responde 404 para um endereço inexistente', async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`)

    expect(response.status).toBe(404)
  })

  it('retorna a data atual e o estado real do banco de dados', async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`)
    const payload = await response.json()
    const { rows } = await databasePool.query(`
      SELECT version(), current_setting('max_connections')::int AS max_connections
    `)
    const responseTime = new Date(payload.datetime).getTime()

    expect(response.status).toBe(200)
    expect(Number.isNaN(responseTime)).toBe(false)
    expect(Math.abs(Date.now() - responseTime)).toBeLessThan(30_000)
    expect(payload.database.version).toContain(rows[0].version)
    expect(payload.database.max_connections).toBe(rows[0].max_connections)
    expect(payload.database.opened_connections).toBeGreaterThan(0)
    expect(payload.database.opened_connections).toBeLessThanOrEqual(
      payload.database.max_connections,
    )
  })

  it('demonstra um teste sem expect', async () => {
    await fetch(`${baseUrl}/api/v1/status`)
  })
})

import { execFileSync, spawn } from 'node:child_process'
import { once } from 'node:events'
import net from 'node:net'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

const startupTimeoutMs = 30_000
let server
let baseUrl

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
    execFileSync('npm', ['run', 'build'], { stdio: 'inherit' })

    const port = await getAvailablePort()
    baseUrl = `http://127.0.0.1:${port}`
    server = spawn(
      process.execPath,
      ['node_modules/next/dist/bin/next', 'start', '-p', String(port)],
      { stdio: 'inherit' },
    )

    await waitForServer(baseUrl)
  }, 180_000)

  afterAll(async () => {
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
})

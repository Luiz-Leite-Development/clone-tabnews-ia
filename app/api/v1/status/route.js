import { Pool } from 'pg'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

function getPoolConfig() {
  const databaseUrl = process.env.DATABASE_URL

  if (databaseUrl) {
    const url = new URL(databaseUrl)
    const sslParameters = [
      'ssl',
      'sslmode',
      'sslcert',
      'sslkey',
      'sslrootcert',
      'sslnegotiation',
    ]
    const urlConfiguresSsl = sslParameters.some((parameter) =>
      url.searchParams.has(parameter),
    )
    const isLocalDatabase = ['localhost', '127.0.0.1', '::1'].includes(
      url.hostname,
    )

    return {
      connectionString: databaseUrl,
      ...(!urlConfiguresSsl && !isLocalDatabase ? { ssl: {} } : {}),
    }
  }

  return {
    host: process.env.POSTGRES_HOST ?? process.env.PGHOST,
    port: Number(process.env.POSTGRES_PORT ?? process.env.PGPORT ?? 5432),
    database: process.env.POSTGRES_DB ?? process.env.PGDATABASE,
    user: process.env.POSTGRES_USER ?? process.env.PGUSER,
    password: process.env.POSTGRES_PASSWORD ?? process.env.PGPASSWORD,
    ...(process.env.DATABASE_SSL === 'true' ? { ssl: {} } : {}),
  }
}

const pool = new Pool(getPoolConfig())

export async function GET() {
  const { rows } = await pool.query(`
    SELECT
      version() AS version,
      current_setting('max_connections')::int AS max_connections,
      (
        SELECT count(*)::int
        FROM pg_stat_activity
        WHERE backend_type = 'client backend'
      ) AS opened_connections
  `)

  return Response.json({
    datetime: new Date().toISOString(),
    database: rows[0],
  })
}

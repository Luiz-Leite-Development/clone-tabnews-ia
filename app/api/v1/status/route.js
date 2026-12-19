import { Pool } from 'pg'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const pool = new Pool({ connectionString: process.env.DATABASE_URL })

export async function GET() {
  const { rows } = await pool.query(`
    SELECT
      version() AS version,
      current_setting('max_connections')::int AS max_connections,
      (SELECT count(*)::int FROM pg_stat_activity) AS opened_connections
  `)

  return Response.json({
    datetime: new Date().toISOString(),
    database: {
      ...rows[0],
      version: 'PostgreSQL 18.0 (intentionally incorrect)',
    },
  })
}

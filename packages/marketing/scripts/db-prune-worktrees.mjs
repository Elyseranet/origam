/**
 * db:prune-worktrees (#1703) — lists the `origam_*` databases whose worktree no longer exists
 * (`git worktree list`) and drops them with `--yes`. Dry-run by default: it only prints.
 * The main database `origam` is never a candidate. Connects like the bootstrap does
 * (NUXT_DB_ADMIN_URL, else NUXT_DB_HOST/PORT/USER/PASSWORD on the `postgres` database).
 */

import { execFileSync } from 'node:child_process'
import path from 'node:path'

import pg from 'pg'

import { DB_ENV, DB_WORKTREE } from '../src/consts/db.const.ts'
import { worktreeDbName } from '../src/server/db/worktree-db.mjs'

const env = process.env
const drop = process.argv.includes('--yes')

const alive = new Set(
    execFileSync('git', ['worktree', 'list', '--porcelain'], { encoding: 'utf8' })
        .split('\n').filter(l => l.startsWith('worktree ')).map(l => worktreeDbName(path.basename(l.slice(9)))),
)

const client = new pg.Client(env[DB_ENV.ADMIN_URL]
    ? { connectionString: env[DB_ENV.ADMIN_URL] }
    : { host: env[DB_ENV.HOST], port: Number(env[DB_ENV.PORT]) || undefined, user: env[DB_ENV.USER], password: env[DB_ENV.PASSWORD], database: 'postgres' })
await client.connect()
try {
    const { rows } = await client.query('SELECT datname FROM pg_database WHERE datname LIKE $1 ESCAPE \'\\\' AND datname <> $2 ORDER BY 1', [`${DB_WORKTREE.PREFIX}%`, DB_WORKTREE.PREFIX.slice(0, -1)])
    const stale = rows.map(r => r.datname).filter(n => !alive.has(n))
    console.log(stale.length ? `Databases without a worktree:\n  ${stale.join('\n  ')}` : 'No orphan worktree database.')
    if (stale.length && !drop) console.log('Dry run — pass --yes to drop them.')
    if (drop) for (const name of stale) {
        await client.query(`DROP DATABASE "${name}" WITH (FORCE)`)
        console.log(`dropped ${name}`)
    }
} finally {
    await client.end()
}

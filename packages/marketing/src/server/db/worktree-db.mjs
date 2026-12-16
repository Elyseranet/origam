/**
 * worktree-db.mjs — one dev database per git worktree (#1703).
 *
 * Two dev servers with different fixtures on one DB overwrite each other's rows. From a linked
 * worktree, with no explicit database name and outside production, the database becomes
 * `origam_<worktree>`; the main checkout keeps whatever it had. An explicit NUXT_DB_NAME or
 * DATABASE_URL always wins, and production is never touched.
 */

import { execFileSync } from 'node:child_process'
import path from 'node:path'

import pg from 'pg'

import { DB_ENV, DB_WORKTREE } from '../../consts/db.const.ts'

const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()

/** `origam_<name>` for a worktree folder name: lower-case, [a-z0-9_] only, within Postgres' 63 bytes. */
export function worktreeDbName (folder) {
    const slug = folder.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '')
    return `${DB_WORKTREE.PREFIX}${slug}`.slice(0, DB_WORKTREE.MAX_LENGTH)
}

/** The derived database name, or null (main checkout, not a repo, explicit name, production). */
export function resolveWorktreeDb (env = process.env, cwd = process.cwd()) {
    if (env[DB_ENV.URL] || env[DB_ENV.NAME] || env.NODE_ENV === 'production') return null
    try {
        const top = git(cwd, 'rev-parse', '--show-toplevel')
        const same = path.resolve(top, git(cwd, 'rev-parse', '--git-dir')) === path.resolve(top, git(cwd, 'rev-parse', '--git-common-dir'))
        return same ? null : worktreeDbName(path.basename(top))
    } catch {
        return null
    }
}

/** Creates the database when missing, through DB_ENV.ADMIN_URL or the `postgres` maintenance database. */
export async function ensureDatabase (env, name) {
    const client = new pg.Client(env[DB_ENV.ADMIN_URL]
        ? { connectionString: env[DB_ENV.ADMIN_URL] }
        : { host: env[DB_ENV.HOST], port: Number(env[DB_ENV.PORT]) || undefined, user: env[DB_ENV.USER], password: env[DB_ENV.PASSWORD], database: 'postgres' })
    await client.connect()
    try {
        const found = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [name])
        if (!found.rowCount) await client.query(`CREATE DATABASE "${name}"`)
        return !found.rowCount
    } finally {
        await client.end()
    }
}

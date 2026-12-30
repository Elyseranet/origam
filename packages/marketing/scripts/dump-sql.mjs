/**
 * dump-sql.mjs — regenerate src/assets/sql/db-seed.sql via pg_dump (filtered).
 *
 * Extracted verbatim from generate-playgrounds.mjs (#191) so the SQL seed can
 * be regenerated UNCONDITIONALLY (docs:dump:sql / the docs-fixtures workflow),
 * not only when new playgrounds are generated. Both callers share this module —
 * single source of truth for the pg_dump args and the bootstrap-safe filter.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

import { DB_ENV, DOC_KINDS } from '../src/consts/db.const.ts'
import { fixtureHash } from '../src/utils/doc-fixture-sync.util.ts'

const marketingDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const dbSeedSql = path.join(marketingDir, 'src', 'assets', 'sql', 'db-seed.sql')
const seedDir = path.join(marketingDir, 'src', 'assets', 'seed')

/** Hash of the fixtures AS COMMITTED — the value the bootstrap computes at boot (#1703). */
export function fixtureHashOnDisk () {
    const texts = {}
    for (const kind of DOC_KINDS) {
        const file = path.join(seedDir, `${kind}.json`)
        texts[kind] = fs.existsSync(file) ? fs.readFileSync(file, 'utf-8') : null
    }
    return fixtureHash(texts)
}

const HASH_ROW = /('seed_fixture_hash', ')([0-9a-f]+)(')/

/** The fixture hash a seed dump carries (null when the row is absent). */
export function readSeedSqlHash (sql) {
    return sql.match(HASH_ROW)?.[2] ?? null
}

/**
 * Stamps `seed_fixture_hash` with the hash of the fixtures AS COMMITTED (#1703). The DB it is dumped
 * from recorded the hash of the fixtures it was SEEDED with, and `docs:dump` rewrites them afterwards:
 * left alone, the stamp would never match the files next to it, and neither the bootstrap nor a guard
 * could tell a seed that lags its fixtures from a faithful one.
 */
export function stampFixtureHash (sql, hash) {
    if (!HASH_ROW.test(sql)) throw new Error("seed_fixture_hash is absent from the dump — run docs:seed first so doc_meta carries it.")
    return sql.replace(HASH_ROW, `$1${hash}$3`)
}

// ─── pg_dump connection args ──────────────────────────────────────────────────

export function buildPgDumpArgs () {
    const env = process.env
    const databaseUrl = env[DB_ENV.URL]

    const baseArgs = [
        '--data-only',
        '--column-inserts',
        '--no-owner',
        '--no-acl',
        '--exclude-table=*migrations*',
        '--exclude-table=doc_translation',
    ]

    if (databaseUrl) {
        return { args: [...baseArgs, databaseUrl], pgEnv: env }
    }

    const host     = env[DB_ENV.HOST]
    const port     = env[DB_ENV.PORT] || '5432'
    const user     = env[DB_ENV.USER]
    const password = env[DB_ENV.PASSWORD]
    const dbName   = env[DB_ENV.NAME]

    if (!host || !dbName) {
        throw new Error(
            `Cannot build pg_dump command: set ${DB_ENV.URL} or ` +
            `${DB_ENV.HOST} + ${DB_ENV.NAME} in the environment.`,
        )
    }

    const args = [
        ...baseArgs,
        `--host=${host}`,
        `--port=${port}`,
        ...(user ? [`--username=${user}`] : []),
        dbName,
    ]
    const pgEnv = password ? { ...env, PGPASSWORD: password } : env
    return { args, pgEnv }
}

// ─── Filter ───────────────────────────────────────────────────────────────────

/** Filter pg_dump output to remove lines the bootstrap plugin cannot handle. */
export function filterPgDumpOutput (raw) {
    return raw
        .split('\n')
        .filter(line =>
            !line.startsWith('CREATE EXTENSION') &&
            !line.startsWith('COMMENT ON EXTENSION') &&
            !line.includes("set_config('search_path'") &&
            !line.startsWith('\\'),
        )
        .join('\n')
}

/**
 * Try to find a running Docker container that hosts the marketing DB.
 * Returns the container name or null when Docker is unavailable / no match.
 */
export function findDockerDbContainer () {
    try {
        const output = execFileSync('docker', [
            'ps', '--format', '{{.Names}}', '--filter', `name=${process.env.DOCS_DB_CONTAINER || 'marketing-db'}`,
        ], { encoding: 'utf-8' }).trim()
        return output.split('\n').find(Boolean) || null
    } catch {
        return null
    }
}

// ─── Regenerate src/assets/sql/db-seed.sql ────────────────────────────────────

export function regenerateDbSeedSql () {
    console.log('\n→ Regenerating src/assets/sql/db-seed.sql via pg_dump ...')

    const { args, pgEnv } = buildPgDumpArgs()

    let raw
    try {
        raw = execFileSync('pg_dump', args, {
            env:       pgEnv,
            maxBuffer: 100 * 1024 * 1024, // 100 MB
        }).toString()
    } catch (nativeErr) {
        if (nativeErr.code !== 'ENOENT') throw nativeErr

        // pg_dump not installed locally — try via docker exec
        const container = findDockerDbContainer()
        if (!container) {
            throw new Error(
                'pg_dump not found in PATH and no running Docker DB container detected. ' +
                'Install postgresql-client or start the docker-compose db service.',
            )
        }

        console.log(`   pg_dump not in PATH — using docker exec on ${container}`)

        // Build args for docker exec (no --host/--port, DB is local inside container)
        const env          = process.env
        const user         = env[DB_ENV.USER] || 'origam'
        const dbName       = env[DB_ENV.NAME] || 'origam_docs'
        const dockerArgs   = [
            'exec', '-e', `PGPASSWORD=${env[DB_ENV.PASSWORD] || 'origam'}`,
            container,
            'pg_dump',
            '--data-only', '--column-inserts', '--no-owner', '--no-acl',
            '--exclude-table=*migrations*',
            '--exclude-table=doc_translation',
            '-U', user, dbName,
        ]

        raw = execFileSync('docker', dockerArgs, {
            maxBuffer: 100 * 1024 * 1024,
        }).toString()
    }

    const filtered = stampFixtureHash(filterPgDumpOutput(raw), fixtureHashOnDisk())
    fs.writeFileSync(dbSeedSql, filtered, 'utf-8')
    console.log(`   Written ${(Buffer.byteLength(filtered, 'utf-8') / 1024 / 1024).toFixed(1)} MB → ${dbSeedSql}`)
}

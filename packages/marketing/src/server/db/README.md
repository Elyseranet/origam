# API-Reference database (ADR 0001 — Ticket A)

PostgreSQL schema backing the marketing API Reference. Accessed through
[TypeORM](https://typeorm.io/) (client `pg`, pure JS — no native binary).

> Entities are declared with TypeORM **decorator** classes (`@Entity` /
> `@Column`) in `.ts`. The migrations and the ingestion pipeline therefore run
> through [`tsx`](https://tsx.is/) (not plain `node`). Every `@Column` carries
> an **explicit `type`**, so the entities never depend on `emitDecoratorMetadata`
> (unsupported by esbuild/Nitro) — only `experimentalDecorators` is needed, which
> both `tsx` and Nitro's esbuild support. Property names are kept in snake_case
> (identical to the columns); `SnakeNamingStrategy` enforces the same mapping.

> The API-Reference pages read this database (`src/server/api/reference/**`).
> The curated `.const.ts` files are gone (ticket F): the source of the data is
> now the committed fixtures `src/assets/seed/<kind>.json` (+ the
> `src/assets/sql/db-seed.sql` snapshot), regenerated from the DS by CI.

## Layout

| File | Role |
|---|---|
| `../../consts/db.const.ts` | Single source of truth: table names, kinds, relation types, env var names. Shared by the migrations, the ingestion script (ticket B) and the Nitro runtime. |
| `connection.mjs` | Resolves the TypeORM pg connection options from the environment. No secret hardcoded. |
| `entities/*.entity.ts` | One TypeORM decorator entity per table (snake_case columns) + `base.entity.ts` (shared id / timestamps, imports `reflect-metadata`) + `index.ts` barrel (`ENTITIES`). |
| `data-source.ts` | Import-safe `DataSource` factory (entities + migrations + `SnakeNamingStrategy` + connection). Builds nothing at import time. |
| `data-source.cli.ts` | Eager `DataSource` instance — default export consumed by the TypeORM CLI (`-d`) ONLY. The runtime/pipeline never import it. |
| `migrations/*.ts` | Versioned TypeORM migrations (raw SQL via `queryRunner`, `up` + `down`). |
| `../../utils/db.util.ts` | Nitro-side lazy DataSource singleton (`useDb`, `pingDb`, `isDbConfigured`). |

## Environment variables

No credential is ever hardcoded — every value is read from the environment.

### Database connection

Convention Nuxt `runtimeConfig` : les variables sont préfixées `NUXT_`.

| Variable | Required | Default | Notes |
|---|---|---|---|
| `NUXT_DB_HOST` | yes | — | Forme primaire (set discret `NUXT_DB_*`). |
| `NUXT_DB_PORT` | no | `5432` | |
| `NUXT_DB_NAME` | yes | — | |
| `NUXT_DB_USER` | yes | — | |
| `NUXT_DB_PASSWORD` | yes | — | |
| `NUXT_DB_SSL` | no | off | `true` → TLS accepting the provider's self-signed chain (managed PG). |
| `DATABASE_URL` | optional | — | Override canonique `postgres://user:pass@host:5432/db` ; prend le pas sur le set `NUXT_DB_*` (pratique local/CLI). |

### Admin backoffice auth (ticket E1)

| Variable | Required | Notes |
|---|---|---|
| `NUXT_ADMIN_PASSWORD_HASH` | yes (for backoffice) | Scrypt hash of the admin password in `<salt-hex>:<hash-hex>` format (see below). Read by `src/utils/admin-auth.util.ts`. |
| `NUXT_SESSION_PASSWORD` | yes (for backoffice) | Session seal secret — minimum 32 random characters. Read by h3 `useSession`. |

**Generating the password hash** (no external dep — plain Node.js):

```bash
node -e "
  const { scryptSync, randomBytes } = require('crypto')
  const s = randomBytes(16).toString('hex')
  console.log(s + ':' + scryptSync('YOUR_PASSWORD', s, 64).toString('hex'))
"
```

**Generating the session secret**:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy these into a local `.env` (git-ignored) for development; in stage/prod
Coolify provisions a PostgreSQL service (port `Y432`) and injects `DATABASE_URL`.

## Commands

```bash
# Apply all pending migrations (up)
npm run db:migrate -w @origam/marketing

# Revert the last applied migration (down) — see "Rollback" below
npm run db:rollback -w @origam/marketing

# Report whether pending migrations exist
npm run db:migrate:status -w @origam/marketing

# Scaffold a NEW migration from the current entity/DB diff (hand-edit after):
npm run db:migrate:make -w @origam/marketing -- ./src/server/db/migrations/MyChange
```

> All four scripts run the TypeORM CLI through `tsx` with an EXPLICIT
> `--tsconfig ./tsconfig.typeorm.json`
> (`tsx --tsconfig ./tsconfig.typeorm.json ./node_modules/typeorm/cli.js … -d ./src/server/db/data-source.cli.ts`).
> That flag is **mandatory**: `tsx` resolves the tsconfig from the CWD, and the
> package `../../../tsconfig.json` `extends ./.nuxt/tsconfig.json`, across which
> `tsx`/`get-tsconfig` drops `experimentalDecorators`. esbuild then emits
> standard (TC39) decorators, which crash TypeORM's legacy decorators
> (`Cannot read properties of undefined (reading 'constructor')` at the first
> `@PrimaryGeneratedColumn`). `tsconfig.typeorm.json` is a standalone config (no
> nuxt `extends`) that keeps `experimentalDecorators` on. The same flag is wired
> into the `docs:*` pipeline scripts. The Nuxt runtime bundle uses
> `nitro.esbuild.options.tsconfigRaw.experimentalDecorators` instead;
> `nuxt typecheck` uses the package `../../../tsconfig.json`.
>
> The initial `InitDocReference` migration is **hand-written** (raw SQL) — do
> NOT regenerate it; `migration:generate` cannot express the functional unique
> indexes (`md5` / `coalesce`), CHECK constraints and the shared trigger.

## ⛔ `db:migrate:make` output is NOT safe to apply verbatim (#831)

None of the 16 entities declares a relation, a `@Check()`, or the 2 functional
unique indexes (`md5(value)`, `coalesce(name, '')`) — those are inexpressible
via TypeORM decorators at all. `migration:generate` therefore diffs the live
schema against what the entities say, concludes 10 FKs, 4 CHECK constraints
and those 2 indexes are superfluous, and proposes to **DROP all 16**. Applying
that output as-is destroys referential integrity and two data invariants,
silently — the command succeeds and the migration runs clean.

**Every migration is gated by `npm run guard:migrations -w @origam/marketing`**
(CI job `migrations-guard`, and `lint-staged` on any staged
`src/server/db/migrations/*.ts`). It parses each migration's `up()` (never
`down()` — a migration undoing its own additions is normal) and fails the
moment a `DROP CONSTRAINT` / `DROP INDEX` (raw SQL or the QueryRunner API)
has no explicit authorization directly above it:

```ts
// origam-allow-destructive: <reason, reviewed by a human, >= 10 characters>
await queryRunner.query(`ALTER TABLE "x" DROP CONSTRAINT "x_y_fkey"`)
```

A directive with no reason, or a trivially short one, authorizes nothing —
the point is a reviewer reading WHY this specific drop is intentional, not a
magic string that silences the tool. See `scripts/guard-migrations.mjs` and
`scripts/migration-guard.mjs` for the full detection logic and rationale
(why only `up()`, why this shape rather than a baseline file, why it also
covers the 2 functional indexes that no entity change could ever fix).

After running `db:migrate:make`, read the generated file. If it contains a
drop you didn't expect: either it's a real defect (declare the missing
`@ManyToOne`/`@JoinColumn` or `@Check()` on the entity, then regenerate), or
it's one of the 2 functional indexes / another case decorators can't express
— in which case hand-edit the generated migration down to only the changes
you actually intended, or annotate the drop if it is genuinely wanted.

## Schema (ADR §3)

One generic root table `doc_entry` (discriminated by `kind`) + normalised child
tables for the requestable collections, a relation graph, a category table, a
sync-audit table and a placeholder `theme` table.

- **Root**: `doc_entry` — `UNIQUE(kind, slug)`, `kind` constrained to the 8
  families, rich component-only blocks stored in `kind_extra jsonb`.
- **Collections** (FK `entry_id`, cascade, ordered by `position`): `doc_prop`,
  `doc_value`, `doc_param`, `doc_return`, `doc_emit`, `doc_slot`, `doc_example`,
  `doc_directive_arg`, `doc_directive_modifier`.
- **Graph**: `doc_relation` (`used_by` / `related` / `family` / `extends`).
- **Navigation**: `doc_category`.
- **Audit**: `doc_sync_run` (one row per ingestion/re-sync run).
- **Placeholder**: `theme` (macro only — not implemented in this scope).

### Editorial vs source boundary

Each table that carries editorial (`[ÉDIT]`) columns has a **row-level
editorial lock** (`edited_by_user` + `editorial_locked_at`). The re-sync
(ticket B) only ever writes source (`[SRC]`) columns and never touches a locked
row's editorial fields. Items removed from the DS source are flagged via
`orphaned_at`, never hard-deleted. An example created or edited in `/admin`
(`edited_by_user`) is never rewritten nor orphaned.

`created_at` / `updated_at` are present on every table; `updated_at` is kept
current automatically by the shared `doc_set_updated_at` trigger.

## Rollback

`db:rollback` reverts the most recent migration. The `down` of
`InitDocReference` drops every object it created — all tables (in FK-safe order:
children → root → standalone) and the shared `doc_set_updated_at` trigger
function. It is fully reversible: `db:rollback` followed by `db:migrate` returns
to an identical schema.

```bash
npm run db:rollback -w @origam/marketing     # drops all doc_* / theme tables + trigger fn
npm run db:migrate -w @origam/marketing       # recreate from scratch
```

> The rollback drops data. In stage/prod, snapshot the database (Coolify backup)
> before rolling back a migration that has live editorial content.

## Full vs partial import (#1351)

Two entry points, both idempotent (a second run reports `created: 0`):

```bash
# PROD — 100 % of the fixtures: migrations + seed, then records the fixture
# hash in doc_meta so the next boot takes the fast path.
DATABASE_URL=… npm run db:import -w @origam/marketing

# DEV — a deterministic ~20 % (same subset on every run), on a FRESH database.
DATABASE_URL=… npm run db:import:dev -w @origam/marketing
```

How the dev subset is chosen (`src/utils/doc-fixture-sample.util.ts`,
constants `DOC_SAMPLE` in `src/consts/db.const.ts`):

- an entry is kept when `sha1(kind:slug) % 100 < percent` — stable, and adding
  an entry never reshuffles the others;
- **always whole**: the `directive` family (6 entries);
- **always pulled in**: the `parent_slug` chain, so the subset adds no dangling
  parent;
- relations are **not** closed over: a relation towards an entry left out stays
  in the table and dangles (owner decision, #1351 — the API ignores an
  unresolvable relation).

Measured on the fixtures of `develop` @ `35e56f982` (2026-11-11), throwaway
PostgreSQL 16:

| | `db:import` | `db:import:dev` |
|---|---|---|
| `doc_entry` | 2780 | 559 (20.1 %) |
| all child rows | 37 243 | 14 583 |
| dangling `parent_slug` | 7 | 1 — inherited (`media`, absent from the full set too) |
| dangling relations | 389 | 675 = 86 inherited + 589 towards entries not sampled |

Child rows do not shrink to 20 %: `enum` keeps 21 entries but 7 426 child rows (the
icon enum alone is large). The pre-existing dangling references of the full set
are tracked in #1353.

**The boot keeps a sampled DB sampled.** `db:import*` store
`seed_sample_percent` in `doc_meta`. The bootstrap plugin resolves the percent
as: env `NUXT_DB_SEED_SAMPLE` (1..100) > `doc_meta.seed_sample_percent` > 100,
and applies the SAME filter before its sync; in partial mode it skips the
`db-seed.sql` bulk load (which loads everything). So a dev server started
without the env var never re-imports 100 % over a 20 % database. A value outside
1..100 is rejected, never guessed.

Sampling never deletes: running `db:import:dev` on a database that already holds
the full set leaves it full. Start from an empty database. To go from partial
to full, run `db:import` (it records `100`).

## Seed & re-sync pipeline (ticket B)

`scripts/generate-api-docs.mjs` was reoriented from writing per-slug `.const.ts`
files to UPSERTing into this database. It reuses the same libs
(`extract` / `merge` / `read-existing`) — no logic is duplicated.

```bash
# First load: ingest the committed fixtures src/assets/seed/<kind>.json (all 8
# families) into the DB without loss. Idempotent; respects the editorial lock.
# (`--sample=N` keeps a deterministic N % — see "Full vs partial import".)
npm run docs:seed -w @origam/marketing

# Re-sync: re-extract STRUCTURAL [SRC] facts from packages/ds/src for all 8
# families and UPSERT only the [SRC] columns each family can honestly derive
# (see RESYNC_POLICY). Editorial fields are never touched. Run on every DS change.
npm run docs:sync -w @origam/marketing

# One family at a time — the eight domain keys are: enums, interfaces, consts,
# utils, composables, types, directives, components.
npm run docs:sync -w @origam/marketing -- --domain=components

# Dry-run drift gates (write nothing, exit 1 if the DB would change):
npm run docs:seed:check -w @origam/marketing
npm run docs:sync:check -w @origam/marketing

# Legacy file writer (kept until the pages are rebranched — ticket F):
npm run docs:generate -w @origam/marketing
```

Properties:
- **Idempotent** — a second identical run reports `created=0 updated=0 orphaned=0`.
- **Non-destructive** — re-sync only writes `[SRC]`; re-seed never overwrites a
  row whose `edited_by_user` lock is set. Items removed from the source are
  flagged `orphaned_at`, never deleted.
- **Audited** — every run writes a `doc_sync_run` row (counts + git sha of the DS).
- **Faithful to source** — re-sync regenerates `[SRC]` from `../../../../ds/src`
  exactly (same rule as `merge.mjs`). NOTE: enums the curated files truncated for
  display (e.g. `mdi-icons`, 31 listed vs 7297 in source) are expanded to the
  full source set by re-sync — a display/policy question for the API/UI layer,
  not a data error.
- **Per-family claims** — "[SRC]" was calibrated on the four original families
  and does NOT hold column for column on the four added later. Each family
  declares what it can derive in `RESYNC_POLICY` (`scripts/generate-api-docs.mjs`);
  anything omitted stays exactly as the catalogue has it. A directive's
  `signature` is hand-written usage forms, a type's `definition` carries a
  hand-added enum expansion, a component's `parent_slug` is an editorial
  grouping — none of the three is overwritten.
- **Links** — after all families are synced, `settleCatalogueLinks` writes the
  target of a relation whose `to_name` names exactly one entry, soft-orphans a
  relation whose `to_slug` no entry has, and clears a `parent_slug` with no head
  (#1353). `guard:seed-sync` fails on any of them left in the fixtures.
- **`db-seed.sql` is stamped** with the hash of the fixtures it was dumped from
  (`docs:dump:sql`, #1703). The bootstrap loads it on an empty database only if
  the stamp matches the shipped fixtures; otherwise it syncs the JSON on top.
  `guard:seed-sync` fails when the two lag apart.
- **One throwaway database per worktree.** A dev server boots a sync from ITS
  fixtures, so two worktrees on the shared `origam` database overwrite each
  other (Card lost its slot zones that way, #1703). Create `<projet>_<ticket>` in
  `dockers-postgres`, point `NUXT_DB_NAME` at it, and `DROP DATABASE` when done.
  `DOCS_DB_CONTAINER=dockers-postgres` lets `docs:dump:sql` use `docker exec`
  when `pg_dump` is not installed locally.
- **Dead entries** — families whose extractor enumerates the whole family
  (`components`, `types`, `directives`) also flag entries the design system no
  longer has, with `doc_entry.orphaned_at`. Soft-flag only; the row and its
  curated prose survive, and the flag clears by itself if the symbol returns.

`--domain=<kind>` restricts a seed (e.g. `--domain=component`);
`--domain=<dir>` restricts a re-sync (e.g. `--domain=enums`).

## Deploy-time auto-sync (bootstrap plugin)

`src/server/plugins/00.db-bootstrap.ts` keeps the live database in sync with the
committed fixtures **at every server boot** — so a new / changed DS component
flows to the API-Reference automatically on the next deploy, with **no manual
step** (no truncate, no re-seed). Editorial `/admin` edits (`edited_by_user`
lock) are always preserved.

Sequence under a Postgres advisory lock (serialises across instances,
NON-FATAL if the DB is down):

1. `runMigrations()` — applies any pending migration (creates `doc_meta` on
   first boot after this feature ships).
2. Compute a **content hash** of the bundled `src/assets/seed/*.json`
   (`fixtureHash`, order-stable over `DOC_KINDS`).
3. **Fast path** — if the hash equals `doc_meta.seed_fixture_hash` (last
   applied), skip entirely. This is the normal boot: ~0 work.
4. Otherwise:
   - **empty DB** → bulk-load `src/assets/sql/db-seed.sql` (fast first deploy);
   - **populated DB** → idempotent `syncFixtures` in one transaction: create new
     entries + children, refresh `[SRC]` columns, **leave locked `[ÉDIT]` rows
     untouched**, flag removed items `orphaned_at` (never delete). Records a
     `doc_sync_run` row.
   - store the new hash.

The sync loop (`syncFixtures`) lives in `src/utils/doc-fixture-sync.util.ts` and is
the **same** code path the standalone `docs:seed` script uses (the script's
fixture branch calls it too) — no duplication between tooling and runtime. The
ingestion reconciliation (`ingestFull`, editorial-lock aware) is imported from
`scripts/db-upsert.ts`; esbuild bundles it (and the fixtures, via the
`assets:db-seed` nitro `serverAssets` mount) into `.output`.

Idempotent: a second boot with unchanged fixtures takes the fast path (0
writes). Self-healing: a DB already in prod without a stored hash triggers one
idempotent sync on the next boot (safe — `[ÉDIT]` locks are respected).

### Fixture regeneration (CI)

`../../../../../.github/workflows/docs-fixtures.yml` regenerates the committed fixtures when
`packages/ds/**` changes on `develop`: spins up Postgres, runs
`db:migrate → docs:sync → docs:dump → docs:playgrounds`, then opens (or
refreshes) a **PR to `develop`** via `peter-evans/create-pull-request` with
`src/assets/seed/*.json` + `src/assets/sql/db-seed.sql`. `develop` is a protected
branch, so the flow is PR-only (default `GITHUB_TOKEN`, no bypass secret) and the
PR is merged by hand. `docs:playgrounds` runs last so `db-seed.sql` is
regenerated (pg_dump, filtered clean — no `\restrict` /
`set_config('search_path'` / `CREATE EXTENSION`) from the final DB state.
Merging the PR → deploy → the boot-time sync above applies the fixtures.

## Healthcheck

`GET /api/health` reports `{ status, db: { configured, ok } }`. When the DB is
**not** configured the endpoint stays `200 ok` (the site still runs; the
API-Reference pages are empty). When it **is** configured but unreachable, it returns
`503 degraded` so orchestrators can gate readiness on the database.

## Build heap

`nuxt build` for this package is heavy (embeds + the bundled API-reference fixtures + the
TypeORM server bundle) and OOMs at Node's default heap
(`FATAL ERROR: Reached heap limit` during "Building Nuxt Nitro server"). Build
with `NODE_OPTIONS=--max-old-space-size=8192` (already set in the `Dockerfile`
build stage). Pre-existing constraint — not specific to the TypeORM migration.

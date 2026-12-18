import vue from "@vitejs/plugin-vue"
import tsconfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from "vitest/config"
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = resolve(__dirname, '..', '..')

export default defineConfig({
    plugins: [
        /*
         * #248 — rejoue, pour les specs, la substitution que Nitro fait au BUILD.
         *
         * `import.meta.dev` est un drapeau injecte a la COMPILATION par
         * Nitro/Nuxt. Hors de leur build il vaut `undefined`, si bien qu'un
         * garde `if (!import.meta.dev) return` prend toujours la branche « pas
         * en dev » : un test du cablage mesurerait alors l'absence du drapeau,
         * jamais le cablage.
         *
         * ⛔ `define: { 'import.meta.dev': 'true' }` NE MARCHE PAS ici, et c'est
         * mesure, pas suppose : sous la transformation SSR de Vitest le `define`
         * n'atteint pas les expressions `import.meta.*`, et `import.meta.dev`
         * reste `undefined`. Cette transformation ciblee est la parade.
         *
         * Portee volontairement reduite a UN fichier : on ne veut pas forcer en
         * branche dev un futur consommateur du meme drapeau sans le savoir.
         */
        {
            name: 'origam:import-meta-dev-for-nitro-plugin-specs',
            enforce: 'pre',
            transform (code: string, id: string) {
                if (!id.includes('server/plugins/01.vue-devtools-plugin-queue')) return null

                return { code: code.replaceAll('import.meta.dev', 'true'), map: null }
            }
        },
        vue(),
        // Walk up to the repo root tsconfig.json so the @origam
        // path alias resolve consistently with the rest of the build.
        tsconfigPaths({
            projects: [resolve(REPO_ROOT, 'tsconfig.json')]
        })
    ],
    resolve: {
        alias: {
            // `~` is the Nuxt-managed alias for `@origam/marketing`'s own
            // `src/` (defined per-app in packages/marketing/nuxt.config.ts,
            // not visible outside the Nuxt build). Registered here so pure
            // (non-Nuxt-runtime) marketing utils under TU/marketing/ can be
            // unit tested without duplicating their import paths.
            '~': resolve(REPO_ROOT, 'packages/marketing/src'),
            // TU/marketing/*.spec.ts pull in marketing source that imports
            // the PUBLISHED `origam/<subpath>` package names (the same way a
            // real consumer app would), unlike the DS's own TU specs which
            // import straight from `packages/ds/src` via the `@origam/*`
            // tsconfig path above. `origam/<subpath>` resolves through
            // package.json `exports` to `dist/src/<subpath>/index.js` — a
            // build artifact `npm run tokens:build -w origam` (the only DS
            // prerequisite the CI unit-test job runs) never produces. Alias
            // the plain-TS barrel subpaths straight to source so these specs
            // don't require a full `npm run build -w origam` just to resolve an
            // enum import.
            // #1173 — `TU/playground/embedded-mode.spec.ts` mounts
            // `Playground.vue`, which imports `useVModel` from
            // `origam/composables`. Without this entry the import resolved
            // to `dist/` — green on a machine that had built the DS, red in
            // CI (measured: « Failed to resolve import "origam/composables" »,
            // reproduced locally with `packages/ds/dist` moved aside).
            'origam/composables': resolve(REPO_ROOT, 'packages/ds/src/composables/index.ts'),
            // #2013 — `Playground.vue` imports `OrigamSheet` from `origam/components` (same reason).
            'origam/components': resolve(REPO_ROOT, 'packages/ds/src/components/index.ts'),
            'origam/enums': resolve(REPO_ROOT, 'packages/ds/src/enums/index.ts'),
            'origam/utils': resolve(REPO_ROOT, 'packages/ds/src/utils/index.ts'),
            'origam/consts': resolve(REPO_ROOT, 'packages/ds/src/consts/index.ts'),
            'origam/types': resolve(REPO_ROOT, 'packages/ds/src/types/index.ts'),
            'origam/interfaces': resolve(REPO_ROOT, 'packages/ds/src/interfaces/index.ts'),
            // #1686 — `useThemeBuilder.ts` imports `origam/themes` as a value.
            'origam/themes': resolve(REPO_ROOT, 'packages/ds/src/themes/index.ts')
        }
    },
    test: {
        /*
         * The vitest root is pinned to the monorepo root so coverage can
         * instrument the library source under `packages/ds/src` — the v8
         * provider only maps files located inside the project root, and the
         * specs live in a sibling package (`packages/tests`). All include /
         * exclude / setup globs below are therefore repo-root-relative.
         *
         * Unit tests live in `packages/tests/TU/`, mirroring the
         * `packages/ds/src/` tree (e.g.
         * `packages/ds/src/composables/Foo/foo.composable.ts` → its spec
         * is at `packages/tests/TU/composables/Foo/foo.composable.spec.ts`).
         *
         * - `e2e/` runs via Playwright (own config) — keep out of vitest
         *   discovery so `test.describe` doesn't collide with Playwright's
         *   runtime.
         * - `a11y/` runs via Playwright (separate config) — same reason.
         * - `.claude/worktrees/**` holds throwaway git worktrees spawned
         *   by parallel Claude agents — must NOT be collected (would
         *   multiply the run by N and surface unrelated branch failures).
         * - `**\/.probe/**` is the scratch area for throwaway diagnostic
         *   probes (`TU/probe/.gitignore` ignores it deliberately). It was
         *   NOT excluded here, so vitest collected it anyway: 12 untracked
         *   files adding 24 tests to every local run. CI clones fresh and
         *   never sees them, so the local gate and the CI gate were not the
         *   same gate — and the pass/fail counts quoted from local runs
         *   silently included work no reviewer could reproduce. A stale
         *   probe asserting «OrigamMenu never emits contextmenu» reddened
         *   the local suite long after that emit had been implemented.
         *   Ignored by git MUST mean ignored by the runner.
         */
        include: ['TU/**/*.spec.ts'],
        exclude: ['node_modules/**', 'dist/**', 'e2e/**', 'a11y/**', '.claude/**', '**/.probe/**', '../../**/node_modules/**', '../../.claude/**'],
        globals: true,
        environment: 'jsdom',
        /*
         * jsdom@25+ does NOT expose the Web Pointer Events spec
         * (PointerEvent class is undefined). useSheetSwipe relies on it
         * for synthetic gesture dispatch. The setup file (loaded before
         * every spec) polyfills PointerEvent on the jsdom window so
         * those tests run unmodified. happy-dom was tested as an
         * alternative environment but broke 5 unrelated specs
         * (sanitize-html string normalisation, ssr-smoke class shape).
         */
        setupFiles: ['./TU/vitest.setup.ts'],
        /*
         * Runs once, before Vite starts transforming any file — see
         * global-setup.ts for why: `packages/marketing/tsconfig.json`
         * extends a git-ignored, Nuxt-generated file that a fresh CI
         * runner never produces (marketing's own `postinstall` script
         * deliberately no-ops `nuxt prepare` in CI), which crashes
         * Vite's built-in per-file tsconfig lookup for every TU/marketing
         * spec with a hard TSConfckParseError.
         */
        globalSetup: ['./global-setup.ts'],
        coverage: {
            provider: 'v8',
            /*
             * text-summary: terminal output (no options needed).
             * lcov: SF paths must be relative to the repo root so SonarQube
             *       (running with sonar.sources=packages at the repo root)
             *       can resolve them. Passing projectRoot=REPO_ROOT forces
             *       istanbul-reports/lcovonly to compute
             *       `path.relative(REPO_ROOT, absoluteFilePath)` instead of
             *       the default `path.relative(packages/tests, …)` which
             *       produces unusable `../ds/src/…` paths.
             */
            reporter: ['text-summary', ['lcov', { projectRoot: REPO_ROOT }]],
            reportsDirectory: resolve(REPO_ROOT, 'coverage'),
            /*
             * allowExternal: true is REQUIRED for cross-package coverage in a
             * pnpm monorepo. Without it, @vitest/coverage-v8 passes
             * `relativePath: true` to the underlying TestExclude instance,
             * which calls `isOutsideDir(cwd, filename)` and returns false for
             * every file whose absolute path sits outside the vitest root
             * (here `packages/tests`). All `packages/ds/src/**` files are
             * therefore silently excluded — producing the 0/0 SF=0 symptom.
             *
             * With allowExternal: true, relativePath is false, so pathToCheck
             * is the raw absolute path. The include patterns below must therefore
             * be absolute strings (resolved via REPO_ROOT) so that minimatch can
             * compare them against the absolute file paths reported by V8.
             */
            allowExternal: true,
            include: [`${resolve(REPO_ROOT, 'packages/ds/src')}/**/*.{ts,vue}`],
            exclude: [
                '**/*.d.ts',
                `${resolve(REPO_ROOT, 'packages/ds/src')}/index.ts`,
                `${resolve(REPO_ROOT, 'packages/ds/src')}/**/index.ts`,
                `${resolve(REPO_ROOT, 'packages/ds/src')}/interfaces/**`,
                `${resolve(REPO_ROOT, 'packages/ds/src')}/types/**`,
                `${resolve(REPO_ROOT, 'packages/ds/src')}/enums/**`
            ],
            all: true,
            clean: true
        }
    }
})

import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import path from 'node:path'

/*
 * The standalone host — "a minimal page to open it" (lot 2). Rooted at this
 * package like the metadata-chain scripts (see `scripts/extract-runtime-
 * metadata.mjs`'s own header), for the same reason: `vue` must resolve
 * through THIS package's `node_modules` symlink, not the workspace root's
 * (pnpm's isolated layout puts no `node_modules/vue` there).
 *
 * `origam` is aliased to DS SOURCE rather than left to resolve through
 * `package.json` `exports` → `dist/`, because `packages/ds` is not built in
 * a fresh checkout and this host must open from one. Mirrors the alias set
 * `packages/tests/vitest.config.ts` and `scripts/extract-runtime-
 * metadata.mjs` already use.
 */
const DS_SRC = path.resolve(__dirname, '../ds/src')

export default defineConfig(({ mode }) => ({
    root: __dirname,
    plugins: [vue()],
    /*
     * #1727 — Histoire's build ships with Vue's production devtools hooks on, and specs rely on
     * the `el.__vueParentComponent` handle they leave on every element (sheet.spec drives the
     * exposed `snapTo()` through it). A plain production build drops it, so the bench restores it.
     */
    define: mode === 'bench' ? { __VUE_PROD_DEVTOOLS__: 'true' } : {},
    server: {
        port: 5183,
        fs: { allow: [path.resolve(__dirname, '../..')] }
    },
    /*
     * #1727 — the static host the e2e `bench` project serves (`vite build` +
     * `vite preview`), as `E2E_STATIC=1` serves the built Histoire. `main.ts`
     * awaits at top level, hence `esnext`. Output (`dist/`) stays inside this package
     * and is gitignored.
     *
     * ⛔ `cssMinify: false`: specs inspect DECLARATIONS through the CSSOM (e.g.
     * btn.spec reads `background-color: transparent` with or without
     * `!important`), and the default minifier rewrites `transparent` as `#0000`
     * — measured: 2 of btn.spec's 30 tests turn red on correct code. A test
     * bench serves the authored CSS; its weight is irrelevant.
     */
    build: {
        target: 'esnext',
        cssMinify: false,
        outDir: 'dist',
        emptyOutDir: true
    },
    resolve: {
        /*
         * ⛔ Order matters: Vite's object-form `alias` matches a string
         * `find` both exactly AND as a `find + '/'` prefix (the same
         * mechanism that lets `@/foo` resolve from a plain `@` alias) — the
         * FIRST matching entry wins. A bare `origam` key placed before the
         * subpath entries swallows every `origam/*` import (rewriting
         * `origam/styles` to `.../origam.ts/styles`, which then 404s) before
         * its own specific entry is ever reached. Every `origam/<subpath>`
         * entry must therefore come BEFORE the bare `origam` entry.
         */
        dedupe: ['vue'],
        alias: {
            'origam/composables': path.join(DS_SRC, 'composables/index.ts'),
            'origam/components': path.join(DS_SRC, 'components/index.ts'),
            'origam/enums': path.join(DS_SRC, 'enums/index.ts'),
            'origam/consts': path.join(DS_SRC, 'consts/index.ts'),
            'origam/types': path.join(DS_SRC, 'types/index.ts'),
            'origam/interfaces': path.join(DS_SRC, 'interfaces/index.ts'),
            'origam/utils': path.join(DS_SRC, 'utils/index.ts'),
            'origam/styles': path.join(DS_SRC, 'assets/css/main.css'),
            'origam/themes': path.join(DS_SRC, 'themes/index.ts'),
            origam: path.join(DS_SRC, 'origam.ts'),
            // #1727 — test components exist in the bench build only (`--mode bench`).
            '@bench-fixtures': mode === 'bench'
                ? path.resolve(__dirname, '../tests/e2e-bench/_fixtures/index.ts')
                : path.resolve(__dirname, 'src/host/bench-fixtures.stub.ts')
        }
    }
}))

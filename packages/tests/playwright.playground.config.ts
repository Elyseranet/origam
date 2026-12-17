import { defineConfig, devices } from '@playwright/test'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = resolve(__dirname, '..', '..')

/**
 * Playground specs — they target the standalone playground host
 * (`npm run dev -w @origam/playground`), not Histoire and not the Nuxt site, so
 * they live in their own directory and their own config: a spec under
 * `./e2e` would be picked up by `playwright.config.ts` and pointed at
 * Histoire's baseURL, where the playground's DOM never exists.
 *
 * Two projects:
 * - `chromium` (`./e2e-playground`) — the playground UI itself;
 * - `bench` (`./e2e-bench`, #1727) — component specs migrated from Histoire,
 *   each opening `/?bench=1&scene=…` (see `e2e-bench/_support/bench.ts`).
 *
 * `E2E_STATIC=1` serves the BUILT host (`npm run build:bench -w @origam/playground`,
 * then `vite preview`), exactly as it serves the built Histoire in
 * `playwright.config.ts`: no per-module Vite cold compile, which is what made
 * the live-server runs slow and flaky there.
 *
 * ⛔ `--strictPort`: without it Vite silently moves to the next free port
 * when the requested one is taken, while `url` below keeps probing the
 * requested one — i.e. a NEIGHBOUR's server. Check the owner first
 * (`lsof -ti :<port>`), or set `E2E_PLAYGROUND_PORT`. In static mode an
 * existing server is never reused: a preview another worktree left on the
 * port would serve ITS bundle, and nothing else would notice.
 */
const PLAYGROUND_PORT = process.env.E2E_PLAYGROUND_PORT ?? '5183'
const STATIC = process.env.E2E_STATIC === '1'

export default defineConfig({
    // `chromium` inherits this testDir; `bench` overrides it. Kept at top level
    // because the spec-coverage guard reads the list report's paths relative to it.
    testDir: './e2e-playground',
    outputDir: './e2e-playground/.results',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    // `list` next to `github`: per-test durations in the job log, needed to rebalance the shards.
    reporter: process.env.CI ? [['github'], ['list']] : 'list',
    use: {
        baseURL: `http://localhost:${PLAYGROUND_PORT}`,
        trace: 'retain-on-failure'
    },
    projects: [
        { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
        { name: 'bench', testDir: './e2e-bench', use: { ...devices['Desktop Chrome'] } }
    ],
    webServer: {
        command: STATIC
            ? `npm run preview -w @origam/playground -- --port ${PLAYGROUND_PORT} --strictPort`
            : `npm run dev -w @origam/playground -- --mode bench --port ${PLAYGROUND_PORT} --strictPort`,
        cwd: REPO_ROOT,
        url: `http://localhost:${PLAYGROUND_PORT}/`,
        reuseExistingServer: !process.env.CI && !STATIC,
        timeout: 120_000
    }
})

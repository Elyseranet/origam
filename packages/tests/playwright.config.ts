import { defineConfig, devices } from '@playwright/test'
import { MARKETING_SPEC_PATTERNS } from './e2e/_support/marketing-specs.const'
import { scratchDirPatterns } from './scratch-dirs.const'

/**
 * Specs the CI `test-e2e` job runs (`E2E_GREEN_ONLY=1`). They read pages written to disk
 * (`file://`, attributes set before the parse), so they need no server and escape the three
 * measurement traps of this repo: a shared port, an iframe that does not recalculate, and jsdom
 * not resolving `var()`. A spec absent from this list and from `MARKETING_GREEN_SPECS` /
 * `e2e-bench/` is recorded by the `spec-coverage` baseline as not running anywhere.
 */
const GREEN_SPECS = [
    'theme-focus-ring-contrast.spec.ts',
    'elevation-rungs.spec.ts',
    'derived-tokens-subtree.spec.ts',
    'dark-subtree-size-tokens.spec.ts',
    'light-subtree-size-tokens.spec.ts',
    'unnamed-theme-specificity.spec.ts',
    'contrast-directive.spec.ts',
    'contrast-directive-settle.spec.ts',

    // #952 — 3/3 verts (102 passed en --repeat-each=3 --retries=0), sortis de la baseline spec-coverage.
    'token-intent-contrast.spec.ts',
    'tokens-prefers-color-scheme.spec.ts',
]

/**
 * Playwright configuration for the SERVER-LESS component specs of origam.
 *
 * The unit tests stay in Vitest (`npm run test:unit -w @origam/tests`). The component specs that
 * need a mounted component run against the playground bench (`playwright.playground.config.ts`,
 * `e2e-bench/`, #1727); the marketing ones against the Nuxt server
 * (`playwright.marketing.config.ts`). What is left here reads pages written to disk (`file://`),
 * so there is no `webServer` and no `baseURL`.
 */
export default defineConfig({
    testDir: './e2e',
    outputDir: './e2e/.results',

    // CI gates on the migrated subset; locally the full suite still runs.
    testMatch: process.env.E2E_GREEN_ONLY === '1' ? GREEN_SPECS : undefined,

    // Marketing-only specs target the Nuxt dev server (:3000) via
    // playwright.marketing.config.ts and its own `MARKETING_BASE_URL`. They
    // live in the same `./e2e` directory, so a full local run of THIS config
    // (no `E2E_GREEN_ONLY`) would otherwise pick them up too and point them at
    // no server at all. See e2e/_support/marketing-specs.const.ts.
    testIgnore: [...MARKETING_SPEC_PATTERNS, ...scratchDirPatterns('./e2e')],

    // One spec per file; specs inside a file run sequentially, but separate files parallelise.
    fullyParallel: true,

    // Forbid `test.only` in CI so a focused spec doesn't silently mask the rest of the suite.
    forbidOnly: !!process.env.CI,

    // Retry once in CI to absorb flakes — never retry locally so the dev sees the failure as it happened.
    retries: process.env.CI ? 1 : 0,

    // No server to contend for: run parallel in CI.
    workers: process.env.CI ? '100%' : undefined,

    reporter: [
        ['html', { outputFolder: 'e2e/.report', open: 'never' }],
        ['list']
    ],

    use: {
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure'
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] }
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] }
        }
    ]
})

/**
 * Specs scoped to the marketing Nuxt dev server (`:3000`), never to Histoire.
 *
 * Single source of truth shared by both Playwright configs:
 * - `playwright.marketing.config.ts` uses it as `testMatch` (these specs
 *   ONLY run there, against `MARKETING_BASE_URL`).
 * - `playwright.config.ts` (Histoire, the default component-e2e config) uses
 *   it as `testIgnore` so a full local run (`playwright test`, no
 *   `E2E_GREEN_ONLY`) never boots these specs against the Histoire baseURL.
 *
 * Before this list existed, every spec below lived only in the marketing
 * config's `testMatch` — `playwright.config.ts` had no matching
 * `testIgnore`, so `testDir: './e2e'` + `testMatch: undefined` (any local
 * full run) picked them up too. Each one calls `page.goto('/...')` against
 * Histoire's baseURL, where the marketing DOM (`.primary-nav`,
 * `.site-footer`, `[data-nav-ready]`, `/changelog`, `/theming`, …) never
 * exists — so every test in the file times out identically on all three
 * engines. That is a harness-scoping bug, not a product defect: it
 * masqueraded as "229 failures reproducible on chromium/firefox/webkit"
 * when triaging the full local e2e run, for `nav-link-availability.spec.ts`
 * (7/7/7), `changelog.spec.ts` (11/10/11) and `theming-feedback-tokens.spec.ts`
 * (1/1/1).
 */
export const MARKETING_SPEC_PATTERNS = [
    '**/marketing-theming.spec.ts',
    '**/marketing-theming-isolation.spec.ts',
    '**/marketing-theme-builder.spec.ts',
    '**/marketing-ssr-first-paint.spec.ts',
    '**/marketing-theming-controls.spec.ts',
    '**/marketing-theming-viewport-height.spec.ts',
    '**/marketing-theming-theme-bg-and-triggers.spec.ts',
    '**/marketing-brand-presets.spec.ts',
    '**/marketing-theming-toggle-vs-split-parity.spec.ts',
    '**/marketing-theme-live-switch.spec.ts',
    '**/marketing-directive-related-link-name.spec.ts',
    '**/marketing-theming-color-grid-clip.spec.ts',
    '**/marketing-why-demo-glass-contrast.spec.ts',
    '**/marketing-primary-nav.spec.ts',
    '**/marketing-site-chrome.spec.ts',
    '**/marketing-enso-chrome.spec.ts',
    '**/site-footer.spec.ts',
    '**/enso-page-header.spec.ts',
    '**/marketing-error-page.spec.ts',
    '**/marketing-enso-media.spec.ts',
    '**/enso-legal-pages.spec.ts',
    '**/marketing-theming-enso-header.spec.ts',
    '**/marketing-enso-lot-e.spec.ts',
    '**/catalog-detail-enso.spec.ts',
    '**/marketing-enso-form.spec.ts',
    '**/catalog-fiche-sections.spec.ts',
    '**/catalog-slot-zones.spec.ts',
    '**/catalog-anatomy-scroll.spec.ts',
    '**/editorial-pages.spec.ts',
    '**/enso-section-rhythm.spec.ts',
    '**/enso-lot-d-layout-navigation.spec.ts',
    '**/enso-lot-a-feedback-status.spec.ts',
    '**/global-cta.spec.ts',
    '**/theming-feedback-tokens.spec.ts',
    '**/home-*.spec.ts',
    '**/why-origam.spec.ts',
    '**/roadmap.spec.ts',
    '**/intro-content.spec.ts',
    '**/stability.spec.ts',
    '**/changelog.spec.ts',
    '**/installation.spec.ts',
    '**/directives.spec.ts',
    '**/components.spec.ts',
    '**/wireframe.spec.ts',
    '**/types.spec.ts',
    '**/composables.spec.ts',
    '**/nav-link-availability.spec.ts',
    '**/marketing-no-third-party.spec.ts',
    '**/marketing-nav-ssr.spec.ts',
    '**/marketing-theme-honored.spec.ts',
    '**/marketing-ssr-both-modes.spec.ts',
    '**/marketing-nav-locale.spec.ts',
    '**/marketing-catalog-detail-nav.spec.ts',
    '**/marketing-catalog-related-categories.spec.ts',
    '**/marketing-command-palette.spec.ts',
    '**/marketing-reference-row-list.spec.ts',
    '**/marketing-component-type-links.spec.ts',
    '**/marketing-home-no-overflow.spec.ts',
    '**/marketing-customize-default-align.spec.ts',
    '**/marketing-header-a11y.spec.ts',
    '**/api-docs-generated.spec.ts',
    '**/marketing-playground-host.spec.ts',
    '**/marketing-theming-preview-width.spec.ts',
    '**/marketing-theming-split-overlay-attach.spec.ts',
    '**/marketing-catalog-index.spec.ts',
    '**/marketing-catalog-motion.spec.ts',
    '**/marketing-select-open-no-scroll.spec.ts',
    '**/marketing-enso-chart-palette.spec.ts',
    '**/marketing-seo-head.spec.ts',
    '**/marketing-btn-radius.spec.ts',
    '**/marketing-alert-status.spec.ts',
    '**/marketing-scroll-hydration.spec.ts',
    '**/catalog-fiche-a11y.spec.ts',
    '**/marketing-dialog-playground-focus.spec.ts',
    '**/marketing-types-hydration.spec.ts',
    '**/catalog-fiche-404.spec.ts',
    '**/marketing-visual-defects.spec.ts',
    '**/marketing-admin-site-text.spec.ts',
]

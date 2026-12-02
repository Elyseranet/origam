import type {
    IRoadmapStatusItem,
    IRoadmapPhase,
    IRoadmapStat
} from '~/interfaces/roadmap.interface'
import { BUILD_STATS } from '~/consts/build-stats.const'

/**
 * Current status items — measured against the repository on 2026-09-25, not
 * transcribed from CHANGELOG.md. Every `done: true` below is backed by a
 * command, re-run on that date with the real exit code captured outside any
 * pipe (load average 2.7 — above ~10 this repository manufactures both false
 * reds and false greens, so the load is part of the measurement):
 *   - npm            : registry.npmjs.org/origam → 2.18.11, tarball
 *                      1 864 944 B (unpacked 9 705 239 B, 3 501 files)
 *   - CI             : 20 jobs across 5 workflows in .github/workflows/
 *   - docs online    : HTTP 200 on the deployed VitePress + Histoire builds
 *   - unit tests     : 7 192 tests green, 564 spec files, 77.81 % statements /
 *                      79.86 % lines (pnpm -F @origam/tests test:coverage, $? = 0)
 *   - e2e specs      : 256 spec files under packages/tests/e2e for 218 stories
 *   - guards         : 29/29 + 16/16 self-tests (pnpm -F origam guards,
 *                      guards:self — both $? = 0)
 *   - inspection     : classeur supprimé du dépôt (#1346) — historique git
 *   - dependencies   : .github/dependabot.yml
 *
 * ⛔ The VERSION is deliberately absent from every string these keys resolve
 * to. `roadmap.status.title_line1` used to read the literal "Where 2.17.1"
 * while the hero badge fifteen lines above already read `useVersion()` — the
 * same page rendering two different versions of itself (#913, a repeat of
 * #743). The version now arrives through `{version}` interpolation from
 * `useVersion()`; only values with no live source (test counts, tarball size)
 * stay literal here, and those carry the measurement date above.
 *
 * The `done: false` entries name the REMAINING GAP, not the whole topic — a
 * red cross next to "no visual-regression gate" is accurate, while one next to
 * "visual quality" would not be. Three remain, re-verified on 2026-09-25: the
 * a11y one stays rescoped (the sweep DOES gate CI since #765, and the
 * violation baseline is now empty — only focus-trap coverage is still thin),
 * visual regression and bundle monitoring have no gate at all.
 *
 * ⛔ Five entries were REMOVED on 2026-09-25 on the owner's instruction, and
 * they are named here so nobody re-adds them believing the list is merely
 * incomplete: `readme_changelog` (fixed by #948 — the CHANGELOG no longer
 * lags), `migration_guide` (there is no v2→v3 to migrate: `3.0.0` is not
 * released, so a guide "blocking the v3 tag" was describing nothing),
 * `e2e_ci_gate`, `public_domain` and `community`. The last three are internal
 * engineering and go-to-market state — true, but not what a public roadmap is
 * for. This page says what the LIBRARY does and does not do yet.
 */
/*
 * #1545 — `unit_tests` et `guards` ne portent plus de chiffre figé : `{unit}`,
 * `{e2e}` et `{guards}` viennent de BUILD_STATS (mesuré au build), et la date
 * de la pastille aussi. `e2e_specs` est fusionné dans `unit_tests`, et
 * `ci_pipeline` est retiré : son « 20 jobs » n'était mesuré par rien.
 */
export const ROADMAP_STATUS_ITEMS: IRoadmapStatusItem[] = [
    { labelKey: 'roadmap.status.npm_published', done: true },
    { labelKey: 'roadmap.status.docs_deployed', done: true },
    { labelKey: 'roadmap.status.unit_tests', done: true },
    { labelKey: 'roadmap.status.guards', done: true },
    { labelKey: 'roadmap.status.inspection', done: true },
    { labelKey: 'roadmap.status.sonarqube', done: true },
    { labelKey: 'roadmap.status.dependency_automation', done: true },
    { labelKey: 'roadmap.status.monorepo', done: true },
    { labelKey: 'roadmap.status.a11y_sweep', done: false },
    { labelKey: 'roadmap.status.visual_regression', done: false },
    { labelKey: 'roadmap.status.bundle_monitoring', done: false }
]

/**
 * Delivered overview stats (#1545) — the first four come from BUILD_STATS,
 * measured in the repository at build time (definitions in
 * build-stats.interface.ts; « stories » = entries of SWEPT_STORIES). The last
 * two are structural: 2 base token themes (light.css + dark.css) and 3 token
 * tiers (primitive / semantic / component).
 *
 * `packages/tests/e2e/roadmap.spec.ts` asserts the FIRST value rendered here
 * against BUILD_STATS.
 */
export const ROADMAP_OVERVIEW_STATS: IRoadmapStat[] = [
    { value: String(BUILD_STATS.componentFamilies), labelKey: 'roadmap.overview.components', icon: 'mdi-shape-outline' },
    { value: String(BUILD_STATS.composables), labelKey: 'roadmap.overview.composables', icon: 'mdi-function-variant' },
    { value: String(BUILD_STATS.directives), labelKey: 'roadmap.overview.directives', icon: 'mdi-code-tags' },
    { value: String(BUILD_STATS.a11ySweptStories), labelKey: 'roadmap.overview.stories', icon: 'mdi-book-open-variant' },
    { value: '2', labelKey: 'roadmap.overview.themes', icon: 'mdi-theme-light-dark' },
    { value: '3', labelKey: 'roadmap.overview.token_tiers', icon: 'mdi-layers-triple-outline' }
]

/**
 * The three horizons of /roadmap — ONLY what the owner has committed to
 * (#1648, decision of 2026-12-02), each item carrying its ticket in its
 * description. Not on this page, on purpose: internal tooling, what is already
 * shipped (the changelog says it), and promises with no commitment. The ids
 * keep their historical spelling (`short-term`, `mid-term`, `long-term`) —
 * they now read « In progress / Next / Later ».
 */
export const ROADMAP_PHASES: IRoadmapPhase[] = [
    {
        id: 'short-term',
        eyebrowKey: 'roadmap.phases.short_term.eyebrow',
        titleKey: 'roadmap.phases.short_term.title',
        intent: 'primary',
        icon: 'mdi-rocket-launch-outline',
        defaultOpen: true,
        items: [
            {
                titleKey: 'roadmap.phases.short_term.variant_preset.title',
                descriptionKey: 'roadmap.phases.short_term.variant_preset.description',
                icon: 'mdi-tune-variant'
            },
            {
                titleKey: 'roadmap.phases.short_term.playground.title',
                descriptionKey: 'roadmap.phases.short_term.playground.description',
                icon: 'mdi-play-box-outline'
            },
            {
                titleKey: 'roadmap.phases.short_term.theme_builder.title',
                descriptionKey: 'roadmap.phases.short_term.theme_builder.description',
                icon: 'mdi-palette-outline'
            }
        ]
    },
    {
        id: 'mid-term',
        eyebrowKey: 'roadmap.phases.mid_term.eyebrow',
        titleKey: 'roadmap.phases.mid_term.title',
        intent: 'warning',
        icon: 'mdi-layers-outline',
        items: [
            {
                titleKey: 'roadmap.phases.mid_term.btn_content_justify.title',
                descriptionKey: 'roadmap.phases.mid_term.btn_content_justify.description',
                icon: 'mdi-format-align-left'
            },
            {
                titleKey: 'roadmap.phases.mid_term.overlay_a11y.title',
                descriptionKey: 'roadmap.phases.mid_term.overlay_a11y.description',
                icon: 'mdi-human-wheelchair'
            },
            {
                titleKey: 'roadmap.phases.mid_term.admin_content.title',
                descriptionKey: 'roadmap.phases.mid_term.admin_content.description',
                icon: 'mdi-pencil-outline'
            },
            {
                titleKey: 'roadmap.phases.mid_term.add_more.title',
                descriptionKey: 'roadmap.phases.mid_term.add_more.description',
                icon: 'mdi-plus-box-outline'
            },
            {
                titleKey: 'roadmap.phases.mid_term.wizard_form.title',
                descriptionKey: 'roadmap.phases.mid_term.wizard_form.description',
                icon: 'mdi-stairs'
            },
            {
                titleKey: 'roadmap.phases.mid_term.page.title',
                descriptionKey: 'roadmap.phases.mid_term.page.description',
                icon: 'mdi-page-layout-header-footer'
            },
            {
                titleKey: 'roadmap.phases.mid_term.section.title',
                descriptionKey: 'roadmap.phases.mid_term.section.description',
                icon: 'mdi-view-agenda-outline'
            },
            {
                titleKey: 'roadmap.phases.mid_term.figure.title',
                descriptionKey: 'roadmap.phases.mid_term.figure.description',
                icon: 'mdi-image-text'
            },
            {
                titleKey: 'roadmap.phases.mid_term.commons.title',
                descriptionKey: 'roadmap.phases.mid_term.commons.description',
                icon: 'mdi-folder-outline'
            }
        ]
    },
    {
        id: 'long-term',
        eyebrowKey: 'roadmap.phases.long_term.eyebrow',
        titleKey: 'roadmap.phases.long_term.title',
        intent: 'info',
        icon: 'mdi-telescope',
        items: [
            {
                titleKey: 'roadmap.phases.long_term.modules.title',
                descriptionKey: 'roadmap.phases.long_term.modules.description',
                icon: 'mdi-puzzle-outline'
            },
            {
                titleKey: 'roadmap.phases.long_term.migration.title',
                descriptionKey: 'roadmap.phases.long_term.migration.description',
                icon: 'mdi-file-search-outline'
            }
        ]
    }
]

/**
 * Fallback bucket for the shipped-catalogue section.
 *
 * ⛔ Replaces `ROADMAP_WAVE4_COMPONENTS`, a hand-maintained list of 15 rows.
 * The section it fed was titled "15 components & features / already shipped",
 * which a reader could only understand as "origam ships 15 components" — while
 * every component in the catalogue is published. The section now reads the
 * LIVE catalogue (`/api/reference/component`), so adding a component to
 * `packages/ds/src/components/` is enough for it to appear: nothing to edit
 * here, nothing to drift.
 *
 * ⛔ Do NOT write a component count anywhere — not in the title, not in a
 * `t()` fallback, not in a comment stated as a fact. The catalogue is
 * editorial data and it differs per environment (the day this was written:
 * 218 entries on the local dev server, 194 on the deployed one). Every figure
 * the page shows comes from the API response it just rendered.
 *
 * This constant is the one thing the live data cannot supply. Grouping the
 * catalogue by category leaves exactly ONE entry homeless: `slide-group`
 * declares `parentSlug: 'slide'`, and `slide` is not a catalogue entry —
 * `Slide/` is a grouping directory with no homonymous component — while also
 * carrying an empty `category`. It is the only entry cumulating both defects.
 *
 * ⛔ PROVISIONAL — this bucket is a workaround, not a fix. The defect is in
 * the data (seven entries point at a `parentSlug` that is not a catalogue
 * entry; a group of sub-components carry `category: ''`) and is tracked in
 * **#954**. When #954 lands, this constant and its bucket should disappear
 * rather than be kept "just in case". The value is a category KEY, never a
 * label: the label is translated in the page via
 * `roadmap.catalogue.category_other`.
 */
export const ROADMAP_CATALOGUE_FALLBACK_CATEGORY = 'other'

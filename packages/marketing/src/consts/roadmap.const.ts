import type { IRoadmapPhase, IRoadmapStat } from '~/interfaces/roadmap.interface'
import { BUILD_STATS } from '~/consts/build-stats.const'

/**
 * Delivered overview stats (#1545, #1648). Every value comes from BUILD_STATS,
 * measured in the repository at build time (definitions in
 * build-stats.interface.ts; « stories » = entries of SWEPT_STORIES), and every
 * label names its unit. Two structural figures that were typed by hand
 * (« 2 base themes », « 3 token tiers ») left with the redesign: nothing
 * measured them.
 *
 * `packages/tests/e2e/roadmap.spec.ts` asserts the values rendered here
 * against BUILD_STATS.
 */
export const ROADMAP_OVERVIEW_STATS: IRoadmapStat[] = [
    { value: String(BUILD_STATS.componentFamilies), labelKey: 'roadmap.overview.components' },
    { value: String(BUILD_STATS.composables), labelKey: 'roadmap.overview.composables' },
    { value: String(BUILD_STATS.directives), labelKey: 'roadmap.overview.directives' },
    { value: String(BUILD_STATS.a11ySweptStories), labelKey: 'roadmap.overview.stories' }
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
        items: [
            {
                titleKey: 'roadmap.phases.short_term.variant_preset.title',
                descriptionKey: 'roadmap.phases.short_term.variant_preset.description'
            },
            {
                titleKey: 'roadmap.phases.short_term.playground.title',
                descriptionKey: 'roadmap.phases.short_term.playground.description'
            },
            {
                titleKey: 'roadmap.phases.short_term.theme_builder.title',
                descriptionKey: 'roadmap.phases.short_term.theme_builder.description'
            }
        ]
    },
    {
        id: 'mid-term',
        eyebrowKey: 'roadmap.phases.mid_term.eyebrow',
        titleKey: 'roadmap.phases.mid_term.title',
        items: [
            {
                titleKey: 'roadmap.phases.mid_term.btn_content_justify.title',
                descriptionKey: 'roadmap.phases.mid_term.btn_content_justify.description'
            },
            {
                titleKey: 'roadmap.phases.mid_term.overlay_a11y.title',
                descriptionKey: 'roadmap.phases.mid_term.overlay_a11y.description'
            },
            {
                titleKey: 'roadmap.phases.mid_term.admin_content.title',
                descriptionKey: 'roadmap.phases.mid_term.admin_content.description'
            },
            {
                titleKey: 'roadmap.phases.mid_term.add_more.title',
                descriptionKey: 'roadmap.phases.mid_term.add_more.description'
            },
            {
                titleKey: 'roadmap.phases.mid_term.wizard_form.title',
                descriptionKey: 'roadmap.phases.mid_term.wizard_form.description'
            },
            {
                titleKey: 'roadmap.phases.mid_term.page.title',
                descriptionKey: 'roadmap.phases.mid_term.page.description'
            },
            {
                titleKey: 'roadmap.phases.mid_term.section.title',
                descriptionKey: 'roadmap.phases.mid_term.section.description'
            },
            {
                titleKey: 'roadmap.phases.mid_term.figure.title',
                descriptionKey: 'roadmap.phases.mid_term.figure.description'
            },
            {
                titleKey: 'roadmap.phases.mid_term.commons.title',
                descriptionKey: 'roadmap.phases.mid_term.commons.description'
            }
        ]
    },
    {
        id: 'long-term',
        eyebrowKey: 'roadmap.phases.long_term.eyebrow',
        titleKey: 'roadmap.phases.long_term.title',
        items: [
            {
                titleKey: 'roadmap.phases.long_term.modules.title',
                descriptionKey: 'roadmap.phases.long_term.modules.description',
                highlight: true
            },
            {
                titleKey: 'roadmap.phases.long_term.migration.title',
                descriptionKey: 'roadmap.phases.long_term.migration.description'
            }
        ]
    }
]

/**
 * Fallback bucket for the catalogue index.
 *
 * The index reads the LIVE catalogue (`/api/reference/component`) and groups it
 * by category, so adding a component to `packages/ds/src/components/` is enough
 * for it to count: nothing to edit here, nothing to drift.
 *
 * ⛔ Do NOT write a component count anywhere — not in the title, not in a
 * `t()` fallback, not in a comment stated as a fact. The catalogue is editorial
 * data and it differs per environment (218 entries on a local dev server, 194
 * on the deployed one, measured 2026-09-25). Every figure the page shows comes
 * from the response it just rendered.
 *
 * Grouping the catalogue by category leaves exactly ONE entry homeless:
 * `slide-group` declares `parentSlug: 'slide'`, and `slide` is not a catalogue
 * entry — while also carrying an empty `category`.
 *
 * ⛔ PROVISIONAL — this bucket is a workaround, tracked in **#954**. When #954
 * lands, this constant and its bucket should disappear. The value is a category
 * KEY, never a label: the label is translated via
 * `roadmap.catalogue.category_other`.
 */
export const ROADMAP_CATALOGUE_FALLBACK_CATEGORY = 'other'

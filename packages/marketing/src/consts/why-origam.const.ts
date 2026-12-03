import { BUILD_STATS } from '~/consts/build-stats.const'
import { WHY_DEMO_THEMES } from '~/consts/why-origam-demo.const'
import type { IStrength, IUseCase, IWeakness } from '~/interfaces/why-origam.interface'

/**
 * Strengths list (S2).
 */
export const WHY_STRENGTHS: IStrength[] = [
    {
        id: 'theming',
        eyebrowKey: 'why_origam.strengths.theming.eyebrow',
        eyebrowFallback: 'Theme',
        shape: 'wide',
        pastel: 'lavande',
        highlight: true,
        plateKey: 'why_origam.strengths.theming.plate',
        plateFallback: 'props',
        titleKey: 'why_origam.strengths.theming.title',
        descriptionKey: 'why_origam.strengths.theming.description',
        descriptionParams: { count: WHY_DEMO_THEMES.length - 1 }
    },
    {
        id: 'charts',
        eyebrowKey: 'why_origam.strengths.charts.eyebrow',
        eyebrowFallback: 'Catalogue',
        shape: 'tall',
        pastel: 'ciel',
        plateValue: BUILD_STATS.componentFamilies,
        titleKey: 'why_origam.strengths.charts.title',
        titleParams: { families: BUILD_STATS.componentFamilies, charts: BUILD_STATS.chartTypes },
        descriptionKey: 'why_origam.strengths.charts.description'
    },
    {
        id: 'vue3',
        eyebrowKey: 'why_origam.strengths.vue3.eyebrow',
        eyebrowFallback: 'Vue 3',
        shape: 'small',
        pastel: 'matcha',
        titleKey: 'why_origam.strengths.vue3.title',
        descriptionKey: 'why_origam.strengths.vue3.description'
    },
    {
        id: 'composables',
        eyebrowKey: 'why_origam.strengths.composables.eyebrow',
        eyebrowFallback: 'Logic',
        shape: 'wide',
        pastel: 'abricot',
        plateValue: BUILD_STATS.composables,
        titleKey: 'why_origam.strengths.composables.title',
        descriptionKey: 'why_origam.strengths.composables.description'
    },
    {
        id: 'css',
        eyebrowKey: 'why_origam.strengths.css.eyebrow',
        eyebrowFallback: 'CSS',
        shape: 'small',
        pastel: 'abricot',
        titleKey: 'why_origam.strengths.css.title',
        descriptionKey: 'why_origam.strengths.css.description'
    },
    {
        id: 'a11y',
        eyebrowKey: 'why_origam.strengths.a11y.eyebrow',
        eyebrowFallback: 'Accessibility',
        shape: 'wide',
        pastel: 'sakura',
        plateValue: BUILD_STATS.a11ySweptStories,
        titleKey: 'why_origam.strengths.a11y.title',
        titleParams: { count: BUILD_STATS.a11ySweptStories },
        descriptionKey: 'why_origam.strengths.a11y.description'
    },
    {
        id: 'treeshake',
        eyebrowKey: 'why_origam.strengths.treeshake.eyebrow',
        eyebrowFallback: 'Bundle',
        shape: 'small',
        pastel: 'matcha',
        titleKey: 'why_origam.strengths.treeshake.title',
        descriptionKey: 'why_origam.strengths.treeshake.description'
    },
    {
        id: 'mit',
        eyebrowKey: 'why_origam.strengths.mit.eyebrow',
        eyebrowFallback: 'License',
        shape: 'small',
        pastel: 'lavande',
        titleKey: 'why_origam.strengths.mit.title',
        descriptionKey: 'why_origam.strengths.mit.description'
    }
]

/**
 * Weaknesses section (S4): what is missing.
 */
export const WHY_WEAKNESSES: IWeakness[] = [
    {
        icon: 'mdi-account-group-outline',
        titleKey: 'why_origam.weaknesses.community.title',
        descriptionKey: 'why_origam.weaknesses.community.description'
    },
    {
        icon: 'mdi-book-open-outline',
        titleKey: 'why_origam.weaknesses.templates.title',
        descriptionKey: 'why_origam.weaknesses.templates.description'
    },
    {
        icon: 'mdi-server-network',
        titleKey: 'why_origam.weaknesses.scale.title',
        descriptionKey: 'why_origam.weaknesses.scale.description'
    }
]

/**
 * Use-cases (S5): when to pick origam and when not.
 */
export const WHY_USE_CASES: IUseCase[] = [
    {
        icon: 'mdi-check-circle-outline',
        titleKey: 'why_origam.use_cases.greenfield.title',
        descriptionKey: 'why_origam.use_cases.greenfield.description',
        fits: true
    },
    {
        icon: 'mdi-check-circle-outline',
        titleKey: 'why_origam.use_cases.saas_product.title',
        descriptionKey: 'why_origam.use_cases.saas_product.description',
        fits: true
    },
    {
        icon: 'mdi-check-circle-outline',
        titleKey: 'why_origam.use_cases.dataviz.title',
        descriptionKey: 'why_origam.use_cases.dataviz.description',
        descriptionParams: { count: BUILD_STATS.chartTypes },
        fits: true
    },
    {
        icon: 'mdi-close-circle-outline',
        titleKey: 'why_origam.use_cases.migration.title',
        descriptionKey: 'why_origam.use_cases.migration.description',
        fits: false
    },
    {
        icon: 'mdi-close-circle-outline',
        titleKey: 'why_origam.use_cases.ecosystem.title',
        descriptionKey: 'why_origam.use_cases.ecosystem.description',
        fits: false
    }
]

import { BUILD_STATS } from '~/consts/build-stats.const'
import type { IFeature } from '~/interfaces/feature.interface'

export const BENEFITS: IFeature[] = [
    {
        titleKey: 'home.benefits.components.title',
        descriptionKey: 'home.benefits.components.description',
        descriptionParams: { families: BUILD_STATS.componentFamilies, charts: BUILD_STATS.chartTypes },
        icon: 'mdi-layers-outline'
    },
    {
        titleKey: 'home.benefits.theming.title',
        descriptionKey: 'home.benefits.theming.description',
        icon: 'mdi-palette-outline'
    },
    {
        titleKey: 'home.benefits.accessibility.title',
        descriptionKey: 'home.benefits.accessibility.description',
        descriptionParams: { scenes: BUILD_STATS.a11ySweptStories },
        icon: 'mdi-human'
    },
    {
        titleKey: 'home.benefits.ecosystem.title',
        descriptionKey: 'home.benefits.ecosystem.description',
        icon: 'mdi-cube-outline'
    }
]

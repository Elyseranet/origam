/**
 * Les 8 catégories du catalogue — source unique, partagée par la navigation des
 * fiches de détail et par la palette ⌘K (#1032).
 */

import type { ICatalogCategory } from '../interfaces/catalog-category.interface'

/** Les 8 catégories du catalogue, dans l'ordre du catalogue (fil d'Ariane, navigation de fiche, palette ⌘K). */
export const CATALOG_CATEGORIES: ICatalogCategory[] = [
    {
        kind: 'component',
        route: '/components',
        labelKey: 'nav.components',
        labelFallback: 'Components',
        introKey: 'components.hero.subtitle',
        introFallback: 'Every component in origam is accessible, token-driven and themeable. Explore them by category, read the API and see them in action.'
    },
    {
        kind: 'composable',
        route: '/composables',
        labelKey: 'nav.composables',
        labelFallback: 'Composables',
        introKey: 'composables.hero.subtitle',
        introFallback: 'Every origam composable is documented with its real TypeScript signature, parameters and return values — sourced directly from the DS source code.'
    },
    {
        kind: 'directive',
        route: '/directives',
        labelKey: 'nav.directives',
        labelFallback: 'Directives',
        introKey: 'directives.hero.subtitle',
        introFallback: 'Six runtime directives that extend any Vue template. From click-outside detection to ripple effects, swipe gestures, viewport tracking, hover classes, and WCAG contrast enforcement.'
    },
    {
        kind: 'interface',
        route: '/interfaces',
        labelKey: 'nav.interfaces',
        labelFallback: 'Interfaces',
        introKey: 'interfaces.hero.subtitle',
        introFallback: 'Every prop interface used across origam components. Fully documented with definitions, properties, extends chains and cross-references to the components that use them.'
    },
    {
        kind: 'type',
        route: '/types',
        labelKey: 'nav.types',
        labelFallback: 'Types',
        introKey: 'types.hero.subtitle',
        introFallback: 'Every TypeScript type and enum used across origam props. Fully documented with definitions, accepted values and cross-references to the components that use them.'
    },
    {
        kind: 'enum',
        route: '/enums',
        labelKey: 'nav.enums',
        labelFallback: 'Enums',
        introKey: 'enums.hero.subtitle',
        introFallback: 'Every TypeScript enum used across origam props. Fully documented with definitions, members and cross-references to the components that use them.'
    },
    {
        kind: 'const',
        route: '/consts',
        labelKey: 'nav.consts',
        labelFallback: 'Constants',
        introKey: 'consts.hero.subtitle',
        introFallback: 'Every SCREAMING_SNAKE_CASE constant exported by origam. Fully documented with definitions, values and cross-references to the parts of the DS that use them.'
    },
    {
        kind: 'util',
        route: '/utils',
        labelKey: 'nav.utils',
        labelFallback: 'Utils',
        introKey: 'utils.hero.subtitle',
        introFallback: 'Every origam utility helper is documented with its real TypeScript signature, parameters and return value — sourced directly from the DS source code.'
    }
]

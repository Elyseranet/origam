/**
 * catalog-icon.util.spec.ts — l'icône d'une carte du catalogue (§3.1) :
 * jamais une classe absente du sprite (elle afficherait la 1re case, l'avatar).
 */
import { describe, expect, it } from 'vitest'

import { CATALOG_COMPONENT_ICON_ALIASES, CATALOG_COMPONENT_ICONS, CATALOG_CATEGORY_ICONS } from '../../../marketing/src/consts/catalog-icon.const'
import { catalogIcon } from '../../../marketing/src/utils/catalog-icon.util'

describe('catalogIcon', () => {
    it('prend l’icône du composant quand le slug existe dans le sprite', () => {
        expect(catalogIcon('component', 'card')).toBe('og-c-card')
    })

    it('suit les alias slug → icône', () => {
        expect(catalogIcon('component', 'btn')).toBe('og-c-button')
    })

    it('retombe sur l’icône de catégorie pour un slug inconnu', () => {
        expect(catalogIcon('component', 'does-not-exist')).toBe(CATALOG_CATEGORY_ICONS.component)
    })

    it('donne l’icône de catégorie hors composants', () => {
        expect(catalogIcon('enum', 'card')).toBe(CATALOG_CATEGORY_ICONS.enum)
    })

    it('chaque alias pointe vers une icône réelle du sprite', () => {
        for (const name of Object.values(CATALOG_COMPONENT_ICON_ALIASES)) expect(CATALOG_COMPONENT_ICONS.has(name), name).toBe(true)
    })
})

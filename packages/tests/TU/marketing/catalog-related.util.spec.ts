// #1172 — lignes de l'encart « Same subject in the other categories » : ordre des catégories, repli au-delà de 12.
import { describe, expect, it } from 'vitest'

import { CATALOG_RELATED_LIMIT } from '~/consts/catalog-detail-nav.const'
import { buildRelatedGroupViews, isRelatedGroupCollapsible } from '~/utils/catalog-related.util'

import type { ICatalogRelatedGroup } from '~/interfaces/catalog-neighbours.interface'
import type { TReferenceKind } from '~/types/api-reference.type'

const t = (key: string, fallback?: string, named?: Record<string, unknown>) => `${key}|${fallback}|${named ? JSON.stringify(named) : ''}`
const localeHref = (path: string) => `/fr${path}`

const entries = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => ({ slug: `${prefix}-${i}`, name: `${prefix}${String(i).padStart(2, '0')}` }))

const related: ICatalogRelatedGroup[] = [
    { kind: 'const', entries: entries('C', 3) },
    { kind: 'interface', entries: entries('I', 22) },
    { kind: 'directive', entries: entries('d', 2) },
    { kind: 'component', entries: entries('btn', 1) }
]

const build = (open: TReferenceKind[] = []) => buildRelatedGroupViews(related, 'component', new Set(open), t, localeHref, 'p')

describe('catalog-related.util', () => {
    it('la limite vaut 12', () => {
        expect(CATALOG_RELATED_LIMIT).toBe(12)
    })

    it('replie strictement au-delà de la limite', () => {
        expect(isRelatedGroupCollapsible(12)).toBe(false)
        expect(isRelatedGroupCollapsible(13)).toBe(true)
    })

    it('suit l’ordre du catalogue et écarte la catégorie de la fiche lue', () => {
        expect(build().map(g => g.kind)).toEqual(['directive', 'interface', 'const'])
    })

    it('garde l’ordre des entrées tel que l’API le livre', () => {
        expect(build().find(g => g.kind === 'interface')!.entries.map(e => e.name)).toEqual(related[1].entries.map(e => e.name))
    })

    it('replie la ligne de 22 : la liste reçoit les 22 entrées, c’est elle qui masque au-delà de la limite', () => {
        const group = build().find(g => g.kind === 'interface')!

        expect(group.entries).toHaveLength(22)
        expect(group.items).toHaveLength(22)
        expect(group.items[0]).toMatchObject({ title: group.entries[0].name, href: group.entries[0].href, 'data-cy': `catalog-related-link-interface-${group.entries[0].slug}` })
        expect(group.isCollapsible).toBe(true)
        expect(group.isOpen).toBe(false)
        expect(group.toggleLabel).toBe('catalog_nav.related_show_all|Show all 22|{"count":22}')
        expect(group.toggleIcon).toBe('mdi-chevron-down')
    })

    it('déplie la ligne demandée, et elle seule', () => {
        const groups = build(['interface'])
        const group = groups.find(g => g.kind === 'interface')!

        expect(group.isOpen).toBe(true)
        expect(group.toggleLabel).toBe('catalog_nav.related_show_fewer|Show fewer|')
        expect(group.toggleIcon).toBe('mdi-chevron-up')
        expect(groups.find(g => g.kind === 'const')!.isOpen).toBe(false)
    })

    it('une ligne sous la limite n’a pas de repli, même demandée ouverte', () => {
        const group = build(['const']).find(g => g.kind === 'const')!

        expect(group.isCollapsible).toBe(false)
        expect(group.isOpen).toBe(false)
    })

    it('construit les liens localisés, les ids et le compteur', () => {
        const group = build().find(g => g.kind === 'directive')!

        expect(group.entries[0].href).toBe('/fr/directives/d-0')
        expect(group.labelId).toBe('p-directive-label')
        expect(group.listId).toBe('p-directive-list')
        expect(group.count).toBe('2')
        expect(group.label).toBe('nav.directives|Directives|')
    })
})

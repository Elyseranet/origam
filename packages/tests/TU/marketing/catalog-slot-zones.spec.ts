/**
 * catalog-slot-zones.spec.ts — #1731 : sur une fiche qui a une anatomie, chaque
 * slot documenté désigne au moins une zone dessinée sur le schéma. Un slot sans
 * zone n'est plus un cas d'affichage : c'est un défaut de la donnée.
 */
import { describe, expect, it } from 'vitest'

import { anatomyLegendClasses, anatomyMarkerNums, anatomySlotZones } from '~/utils/anatomy-slot.util'

import component from '../../../marketing/src/assets/seed/component.json'
import rootSlots from './catalog-slot-zones.root.json'

const withAnatomy = component.entries.filter(e => e.entry.kind_extra?.anatomy?.svg)

describe('zones de slot de toutes les fiches', () => {
    it('le catalogue contient des fiches avec anatomie', () => {
        expect(withAnatomy.length).toBeGreaterThan(100)
    })

    it('chaque slot documenté a une zone dessinée', () => {
        const missing: Record<string, string[]> = {}

        for (const { entry, slots } of withAnatomy) {
            const { svg, code, legend } = entry.kind_extra.anatomy
            const zones = anatomySlotZones(code ?? '', legend ?? [], anatomyMarkerNums(svg))
            const lost = (slots ?? []).map((s: { slot: string }) => s.slot).filter((name: string) => !zones[name])

            if (lost.length) missing[entry.slug] = lost
        }

        expect(missing).toEqual({})
    })

    // #1738 : `todo` = slots encore à placer sur leur élément, `kept` = slots dont la racine est la bonne zone.
    // L'égalité est stricte : un nouveau slot sur la racine échoue, un slot placé doit quitter la liste.
    it('aucun slot de plus ne désigne seulement la racine', () => {
        const found: Record<string, string[]> = {}
        const listed: Record<string, string[]> = {}

        for (const { entry, slots } of withAnatomy) {
            const { svg, code, legend } = entry.kind_extra.anatomy
            const zones = anatomySlotZones(code ?? '', legend ?? [], anatomyMarkerNums(svg))
            const root = (legend ?? []).find((item: { cls: string }) => anatomyLegendClasses(item.cls).includes(`origam-${entry.slug}`))?.num
            const onRoot = (slots ?? []).map((s: { slot: string }) => s.slot)
                .filter((name: string) => zones[name]?.every(num => num === root))

            if (onRoot.length) found[entry.slug] = [...new Set<string>(onRoot)].sort()
        }

        for (const list of [rootSlots.todo, rootSlots.kept] as Array<Record<string, string[]>>) {
            for (const [slug, names] of Object.entries(list)) listed[slug] = [...(listed[slug] ?? []), ...names].sort()
        }

        expect(found).toEqual(listed)
    })

    // #1738 : un slot va sur l'élément qui l'entoure, une seule fois. `multi` = les exceptions restantes.
    it('aucun slot n’occupe deux repères', () => {
        const found: Record<string, string[]> = {}

        for (const { entry } of withAnatomy) {
            const { svg, code, legend } = entry.kind_extra.anatomy
            const zones = anatomySlotZones(code ?? '', legend ?? [], anatomyMarkerNums(svg))
            const twice = Object.keys(zones).filter(name => zones[name]!.length > 1).sort()

            if (twice.length) found[entry.slug] = twice
        }

        expect(found).toEqual(rootSlots.multi)
    })
})

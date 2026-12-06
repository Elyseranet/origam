/**
 * catalog-slot-zones.spec.ts — #1731 : sur une fiche qui a une anatomie, chaque
 * slot documenté désigne au moins une zone dessinée sur le schéma. Un slot sans
 * zone n'est plus un cas d'affichage : c'est un défaut de la donnée.
 */
import { describe, expect, it } from 'vitest'

import { anatomyMarkerNums, anatomySlotZones } from '~/utils/anatomy-slot.util'

import component from '../../../marketing/src/assets/seed/component.json'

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
})

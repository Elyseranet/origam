/**
 * anatomy-zone.util.spec.ts — #1738 : le générateur de zones et le contrôle de recouvrement des pastilles.
 */
import { describe, expect, it } from 'vitest'

import { anatomyMarkerOverlaps, anatomyMarkerTextOverlaps, anatomySlotZones, anatomyTagMarkers, anatomyTextsOutside } from '~/utils/anatomy-slot.util'
import { buildAnatomy } from '~/utils/anatomy-zone.util'
import { applyReferenceTranslations, referenceTranslationSlots, translationSourceHash } from '~/utils/reference-translation.util'

import component from '../../../marketing/src/assets/seed/component.json'

import baseline from './anatomy-marker-overlaps.baseline.json'

const marker = (n: number, x: number, y: number, fill = 'red') =>
    `<circle cx="${x}" cy="${y}" r="9" fill="${fill}"/><text x="${x}" y="${y + 3}">${n}</text>`

const legend = (...items: Array<[number, string]>) =>
    items.map(([num, cls]) => ({ num, cls, descriptionKey: `k.${num}`, descriptionFallback: `item ${num}` }))

const anatomy = {
    svg: `${marker(1, 20, 20)}<g transform="translate(0,40)">${marker(2, 300, 30, 'grey')}</g><text x="1" y="1">② is decorative</text>`,
    code: '',
    svgDesc: 'Schematic with 2 numbered internal parts.',
    figcaption: '2 internal parts. The part ② is decorative.',
    legend: legend([1, '.x'], [2, '.x__deco'])
}

describe('buildAnatomy', () => {
    const built = buildAnatomy(anatomy, {
        slug: 'x',
        code: '<div class="x"><div class="x__pre"><slot name="pre"/></div></div>',
        zones: [{ cls: '.x__pre', slots: ['pre'], box: { x: 100, y: 10, w: 60, h: 40 }, description: 'Before.' }]
    })

    it('numérote en continu dans l\'ordre de lecture et recale les renvois', () => {
        expect(built.legend!.map(item => [item.num, item.cls])).toEqual([[1, '.x'], [2, '.x__pre'], [3, '.x__deco']])
        expect(built.figcaption).toBe('3 internal parts. The part ③ is decorative.')
        expect(built.svgDesc).toBe('Schematic with 3 numbered internal parts.')
        expect(built.svg).toContain('③ is decorative')
    })

    it('laisse chaque pastille dans son groupe, écrit le nom du slot et donne sa zone au slot', () => {
        expect(built.svg).toMatch(/<g transform="translate\(0,40\)"><circle[^>]*><\/?[^>]*>?<text[^>]*>3<\/text><\/g>|<g transform="translate\(0,40\)"><circle[^>]*\/><text[^>]*>3<\/text><\/g>/)
        expect(built.svg).toContain('>#pre</text>')
        expect(built.svg).not.toContain('grey')
        expect(anatomySlotZones(built.code!, built.legend!).pre).toEqual([2])
    })

    it('n\'écrit pas un nom qui ne tient pas, et sépare deux pastilles superposées', () => {
        const crowded = buildAnatomy({ ...anatomy, svg: marker(1, 20, 20) + marker(2, 24, 20) }, {
            slug: 'x',
            zones: [{ cls: '.x__pre', slots: ['a-very-long-slot-name'], box: { x: 100, y: 10, w: 30, h: 20 }, description: 'Before.' }]
        })
        expect(crowded.svg).not.toContain('#a-very-long-slot-name')
        expect(anatomyMarkerOverlaps(crowded.svg!, crowded.legend!)).toEqual([])
    })
})

describe('pastilles', () => {
    it('ne classe ni un grand cercle ni un texte non numéroté', () => {
        const svg = `${marker(1, 20, 20)}<circle cx="5" cy="5" r="16"/><text>1</text><circle cx="9" cy="9" r="9"/><text>+N</text>`
        expect(anatomyTagMarkers(svg, legend([1, '.x'])).match(/class="anatomy-marker"/g)).toHaveLength(1)
    })

    it('voit une pastille posée sur un mot et un texte coupé par le cadre', () => {
        const svg = `${marker(1, 20, 20)}<text x="12" y="24" font-size="10">Status</text><text x="90" y="5" font-size="10" text-anchor="end">a title far too long for its frame</text>`

        expect(anatomyMarkerTextOverlaps(svg, legend([1, '.x']))).toEqual([[1, 'Status']])
        expect(anatomyTextsOutside(svg, '0 0 100 40')).toEqual(['a title far too long for its frame'])
    })

    it.each([
        ['pastille contre pastille', 'markers', (a: any) => anatomyMarkerOverlaps(a.svg, a.legend ?? [])],
        ['pastille contre texte', 'text', (a: any) => anatomyMarkerTextOverlaps(a.svg, a.legend ?? [])],
        ['texte hors du viewBox', 'outside', (a: any) => anatomyTextsOutside(a.svg, a.svgViewBox)]
    ] as const)('aucune nouvelle fiche avec %s (la liste ne peut que raccourcir)', (_, key, check) => {
        const failing = component.entries
            .filter(({ entry }: any) => entry.kind_extra?.anatomy?.svg)
            .filter(({ entry }: any) => check(entry.kind_extra.anatomy).length)
            .map(({ entry }: any) => entry.slug)
            .sort()

        expect(failing).toEqual(baseline[key])
    })
})

describe('prose traduisible du schéma', () => {
    it('remplace le texte de la clé, échappé', () => {
        const doc = { slug: 'x', anatomy: { svg: '<text y="1" data-i18n-key="components.x.anatomy.note">A &amp; B</text>' } }
        const slots = referenceTranslationSlots('component', doc)
        applyReferenceTranslations(slots, new Map([['components.x.anatomy.note', { value: '<é & è>', sourceHash: translationSourceHash('A & B') }]]))

        expect(doc.anatomy.svg).toBe('<text y="1" data-i18n-key="components.x.anatomy.note">&lt;é &amp; è&gt;</text>')
    })
})

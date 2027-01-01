import { anatomyLegendClasses } from './anatomy-slot.util.ts'
import { ANATOMY_LABEL, ANATOMY_MARKER, ANATOMY_ZONE_STYLE } from '../consts/anatomy-zone.const.ts'

import type { IAnatomyMarker, IAnatomySpec, IAnatomyZone } from '../interfaces/anatomy-zone.interface.ts'
import type { IComponentAnatomy, IComponentAnatomyLegendItem } from '../interfaces/components-catalog.interface.ts'

const MARKER = /<circle\b([^>]*?)\/?>(?:<\/circle>)?\s*<text\b[^>]*>\s*(\d+)\s*<\/text>/g
const CIRCLED_FIRST = 0x2460
const CIRCLED_LAST = 0x2473
/** Deux pastilles à moins de cette hauteur d'écart se lisent sur la même ligne. */
const ROW_HEIGHT = 20

const attr = (attrs: string, name: string) => Number(new RegExp(`\\b${name}="([\\d.]+)"`).exec(attrs)?.[1])

const drawMarker = ({ num, x, y, r }: IAnatomyMarker) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${ANATOMY_MARKER.fill}"/><text x="${x}" y="${y + 3}" font-size="9" fill="${ANATOMY_MARKER.text}" text-anchor="middle" font-weight="700">${num}</text>`

/** Noms des slots écrits dans la zone quand ils y tiennent, sans passer sous la pastille ; jamais traduits. */
function drawLabel (slots: string[], { x, y, w, h }: NonNullable<IAnatomyZone['box']>): string {
    const names = slots.map(slot => `#${slot}`)
    const width = (text: string) => text.length * ANATOMY_LABEL.charWidth
    const lines = [[names.join(' ')], names].find(candidate =>
        candidate.every(line => width(line) <= w - 4) &&
        candidate.length * ANATOMY_LABEL.lineHeight <= h - 2 &&
        // coin haut gauche réservé à la pastille
        ((w - Math.max(...candidate.map(width))) / 2 > ANATOMY_MARKER.radius || (h - candidate.length * ANATOMY_LABEL.lineHeight) / 2 > ANATOMY_MARKER.radius))
    if (!lines) return ''

    const first = y + h / 2 - (lines.length - 1) * ANATOMY_LABEL.lineHeight / 2 + 3

    return lines.map((line, i) => `<text x="${x + w / 2}" y="${first + i * ANATOMY_LABEL.lineHeight}" font-size="${ANATOMY_LABEL.fontSize}" fill="${ANATOMY_ZONE_STYLE.label}" text-anchor="middle">${line}</text>`).join('')
}

const drawZone = (zone: IAnatomyZone, num: number) => {
    const { x, y, w, h } = zone.box!

    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${ANATOMY_ZONE_STYLE.fill}" stroke="${ANATOMY_ZONE_STYLE.stroke}" stroke-dasharray="4 2"/>` +
        drawLabel(zone.slots, zone.box!) +
        drawMarker({ num, x, y, r: ANATOMY_MARKER.radius })
}

/** Décale vers la droite toute pastille qui en recouvre une précédente. */
function separate (markers: IAnatomyMarker[]): void {
    markers.forEach((marker, i) => {
        const hits = () => markers.slice(0, i).find(other => Math.hypot(other.x - marker.x, other.y - marker.y) < other.r + marker.r)
        for (let other = hits(); other; other = hits()) marker.x = other.x + other.r + marker.r + 1
    })
}

/** Numéros continus dans l'ordre de lecture (ligne puis colonne), la racine restant 1. */
function readingOrder (markers: IAnatomyMarker[], rootNum: number): Map<number, number> {
    const byY = [...markers].sort((a, b) => a.y - b.y)
    const rows: IAnatomyMarker[][] = []
    for (const marker of byY) {
        const row = rows.at(-1)
        if (row && marker.y - row[0]!.y < ROW_HEIGHT) row.push(marker)
        else rows.push([marker])
    }
    const ordered = rows.flatMap(row => row.sort((a, b) => a.x - b.x)).map(marker => marker.num)

    return new Map([...new Set([rootNum, ...ordered])].map((num, i) => [num, i + 1]))
}

/**
 * Applique à une anatomie les zones d'une fiche (#1738) : légende, dessin, pastilles d'une seule couleur,
 * sans recouvrement, numérotées en continu, et renvois chiffrés (①, « 8 internal parts ») recalés.
 */
export function buildAnatomy (anatomy: IComponentAnatomy, spec: IAnatomySpec): IComponentAnatomy {
    const moved = new Set(spec.zones.flatMap(zone => zone.slots))
    const legend: IComponentAnatomyLegendItem[] = (anatomy.legend ?? []).map(item => ({ ...item, slots: item.slots?.filter(slot => !moved.has(slot)) }))
    const key = `components.${spec.slug.replaceAll('-', '_')}.anatomy`
    let next = Math.max(0, ...legend.map(item => item.num))

    let drawing = ''
    for (const zone of spec.zones) {
        let item = legend.find(entry => entry.cls === zone.cls || anatomyLegendClasses(entry.cls).includes(zone.cls.replace(/^\./, '')))
        if (!item) {
            if (!zone.description) throw new Error(`${spec.slug}: ${zone.cls} needs a description`)
            item = { num: ++next, cls: zone.cls, descriptionKey: `${key}.${zone.cls.replace(/^\./, '').replace(/\W+/g, '_')}`, descriptionFallback: zone.description }
            legend.push(item)
        }
        item.slots = [...(item.slots ?? []), ...zone.slots]
        if (zone.box) drawing += drawZone(zone, item.num)
    }

    const nums = new Set(legend.map(item => item.num))
    const source = (spec.svg ?? anatomy.svg ?? '') + drawing
    const found = [...source.matchAll(MARKER)]
        .map(match => ({ num: Number(match[2]), x: attr(match[1]!, 'cx'), y: attr(match[1]!, 'cy'), r: attr(match[1]!, 'r'), at: match.index }))
        .filter(marker => nums.has(marker.num) && marker.r <= ANATOMY_MARKER.radius + 1)
    // la dernière dessinée l'emporte : une zone redessinée remplace son ancienne pastille
    const markers = [...new Map(found.map(marker => [marker.num, marker])).values()]
    separate(markers)
    const order = readingOrder(markers, legend.find(item => item.num === 1)?.num ?? 1)
    for (const item of legend) if (!order.has(item.num)) order.set(item.num, order.size + 1)

    const renumber = (text: string) => text.replace(/[①-⑳]/g, (digit) => {
        const num = order.get(digit.charCodeAt(0) - CIRCLED_FIRST + 1)
        if (!num) return digit
        return num <= CIRCLED_LAST - CIRCLED_FIRST + 1 ? String.fromCharCode(CIRCLED_FIRST + num - 1) : `(${num})`
    })
    const recount = (text: string) => text.replace(new RegExp(`\\b${anatomy.legend?.length}(?= (numbered |internal )*(internal|parts|zones|elements))`, 'g'), String(legend.length))

    // réécrites à leur place : une pastille posée dans un `<g transform>` doit y rester
    const redrawn = new Map(found.map(({ at, num }) => {
        const marker = markers.find(other => other.at === at)
        return [at, marker ? drawMarker({ ...marker, num: order.get(num)! }) : '']
    }))
    const svg = source.replace(MARKER, (match: string, _circle: string, _num: string, at: number) => redrawn.get(at) ?? match)

    return {
        ...anatomy,
        svg: renumber(svg),
        svgViewBox: spec.viewBox ?? anatomy.svgViewBox,
        code: spec.code ?? anatomy.code,
        svgDesc: spec.svgDesc ?? (anatomy.svgDesc && recount(anatomy.svgDesc)),
        figcaption: spec.figcaption ?? (anatomy.figcaption && renumber(recount(anatomy.figcaption))),
        legend: legend
            .map(({ slots, ...item }) => ({ ...item, num: order.get(item.num)!, descriptionFallback: renumber(item.descriptionFallback), ...(slots?.length ? { slots } : {}) }))
            .sort((a, b) => a.num - b.num)
    }
}

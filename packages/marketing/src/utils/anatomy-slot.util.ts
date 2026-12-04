import type { IComponentAnatomyLegendItem } from '~/interfaces/components-catalog.interface'

/** Balises vides : jamais empilées, faute de balise fermante. */
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])

const TAG_PATTERN = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g

const MARKER_PATTERN = /<circle\b[^>]*>\s*<text\b[^>]*>\s*(\d+)\s*<\/text>/g

/** Numéros des pastilles réellement dessinées dans le schéma SVG. */
export function anatomyMarkerNums (svg: string): Set<number> {
    return new Set([...svg.matchAll(MARKER_PATTERN)].map(match => Number(match[1])))
}

/**
 * Zones de l'anatomie où écrit chaque slot (§4.3) : `slot → numéros de légende`.
 *
 * Déduit du snippet `anatomy.code` (le template annoté du composant), jamais
 * supposé : un `<slot name="x">` appartient au plus proche ancêtre dont la
 * classe BEM figure dans la légende. Un item de légende peut aussi déclarer
 * lui-même ses `slots` (snippet absent ou sans classe BEM) : les deux sources
 * s'additionnent. Un slot que ni l'une ni l'autre ne place n'a pas de zone.
 * Avec `markers`, une zone dont le schéma ne dessine pas la pastille est écartée :
 * on ne promet pas un surlignage que personne ne verrait.
 */
export function anatomySlotZones (code: string, legend: readonly IComponentAnatomyLegendItem[], markers?: ReadonlySet<number>): Record<string, number[]> {
    const numByClass = new Map(legend.map(item => [item.cls.replace(/^\./, ''), item.num]))
    const stack: Array<{ tag: string, num?: number }> = []
    const zones: Record<string, number[]> = {}

    for (const match of code.matchAll(TAG_PATTERN)) {
        const [, closing, rawTag, attrs = '', selfClosing] = match
        if (!rawTag) continue

        const tag = rawTag.toLowerCase()

        if (closing) {
            const at = stack.map(entry => entry.tag).lastIndexOf(tag)
            if (at !== -1) stack.length = at

            continue
        }

        if (tag === 'slot') {
            const name = /\bname="([^"]+)"/.exec(attrs)?.[1] ?? 'default'
            const owner = [...stack].reverse().find(entry => entry.num !== undefined)

            if (owner?.num !== undefined && !zones[name]?.includes(owner.num)) (zones[name] ??= []).push(owner.num)
        }

        if (selfClosing || VOID_TAGS.has(tag)) continue

        const classes = /\bclass="([^"]*)"/.exec(attrs)?.[1]?.split(/\s+/) ?? []
        const num = classes.map(cls => numByClass.get(cls)).find(n => n !== undefined)

        stack.push({ tag, num })
    }

    for (const item of legend) {
        for (const name of item.slots ?? []) {
            if (!zones[name]?.includes(item.num)) (zones[name] ??= []).push(item.num)
        }
    }

    for (const [name, nums] of Object.entries(zones)) {
        const drawn = markers ? nums.filter(num => markers.has(num)) : nums

        if (drawn.length) zones[name] = drawn.sort((a, b) => a - b)
        else delete zones[name]
    }

    return zones
}

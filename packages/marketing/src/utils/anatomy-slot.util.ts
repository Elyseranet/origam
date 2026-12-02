import type { IComponentAnatomyLegendItem } from '~/interfaces/components-catalog.interface'

/** Balises vides : jamais empilées, faute de balise fermante. */
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])

const TAG_PATTERN = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g

/**
 * Zones de l'anatomie où écrit chaque slot (§4.3) : `slot → numéros de légende`.
 *
 * Déduit du snippet `anatomy.code` (le template annoté du composant), jamais
 * supposé : un `<slot name="x">` appartient au plus proche ancêtre dont la
 * classe BEM figure dans la légende. Un slot absent du snippet n'a pas de zone.
 */
export function anatomySlotZones (code: string, legend: readonly IComponentAnatomyLegendItem[]): Record<string, number[]> {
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

    return zones
}

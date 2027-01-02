import type { IComponentAnatomyLegendItem } from '~/interfaces/components-catalog.interface'

/** Balises vides : jamais empilées, faute de balise fermante. */
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])

const TAG_PATTERN = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g

const MARKER_PATTERN = /<circle\b[^>]*>\s*<text\b[^>]*>\s*(\d+)\s*<\/text>/g

const MARKER_PARTS = /<circle\b([^>]*?)(\/?)>(\s*)<text\b([^>]*)>(\s*(\d+)\s*)<\/text>/g

/** Au-delà, un cercle numéroté est un élément dessiné (jour sélectionné, pastille de badge), pas une pastille. */
const MARKER_MAX_RADIUS = 10

const attr = (attrs: string, name: string) => Number(new RegExp(`\\b${name}="([\\d.]+)"`).exec(attrs)?.[1])

/** Classe les pastilles pour que la page les peigne toutes pareil, quelle que soit la couleur écrite dans le schéma. */
export function anatomyTagMarkers (svg: string, legend: readonly IComponentAnatomyLegendItem[]): string {
    const nums = new Set(legend.map(item => item.num))

    return svg.replace(MARKER_PARTS, (match, circle: string, slash: string, gap: string, text: string, label: string, num: string) =>
        nums.has(Number(num)) && attr(circle, 'r') <= MARKER_MAX_RADIUS
            ? `<circle class="anatomy-marker"${circle}${slash}>${gap}<text class="anatomy-marker-num"${text}>${label}</text>`
            : match)
}

/** Paires de pastilles de légende qui se recouvrent. */
export function anatomyMarkerOverlaps (svg: string, legend: readonly IComponentAnatomyLegendItem[]): Array<[number, number]> {
    const nums = new Set(legend.map(item => item.num))
    const markers = [...svg.matchAll(MARKER_PARTS)]
        .map(match => ({ num: Number(match[6]), x: attr(match[1]!, 'cx'), y: attr(match[1]!, 'cy'), r: attr(match[1]!, 'r') }))
        .filter(marker => nums.has(marker.num) && marker.r <= MARKER_MAX_RADIUS)

    return markers.flatMap((a, i) => markers.slice(i + 1)
        .filter(b => Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r)
        .map((b): [number, number] => [a.num, b.num]))
}

const TEXT_PATTERN = /<text\b([^>]*)>([^<]*)<\/text>/g

// shortcut: largeur estimée par chasse moyenne et `transform` ignoré ; mesurer au navigateur si le contrôle se trompe.
function anatomyTextBoxes (svg: string) {
    return [...svg.replace(MARKER_PARTS, '').matchAll(TEXT_PATTERN)].flatMap(([, attrs = '', content = '']) => {
        const text = content.replace(/&[#\w]+;/g, '_').trim()
        const size = attr(attrs, 'font-size') || 10
        const width = text.length * size * (/mono/i.test(attrs) ? 0.6 : 0.52)
        const anchor = /text-anchor="(middle|end)"/.exec(attrs)?.[1]
        const x = attr(attrs, 'x') - (anchor === 'middle' ? width / 2 : anchor === 'end' ? width : 0)
        const y = attr(attrs, 'y') - size * 0.8

        return text && !Number.isNaN(x + y) ? [{ text, x, y, width, height: size }] : []
    })
}

/** Pastilles de légende posées sur un texte du schéma. */
export function anatomyMarkerTextOverlaps (svg: string, legend: readonly IComponentAnatomyLegendItem[]): Array<[number, string]> {
    const nums = new Set(legend.map(item => item.num))
    const texts = anatomyTextBoxes(svg)

    return [...svg.matchAll(MARKER_PARTS)].flatMap(match => {
        const num = Number(match[6])
        const x = attr(match[1]!, 'cx')
        const y = attr(match[1]!, 'cy')
        const r = attr(match[1]!, 'r')

        if (!nums.has(num) || r > MARKER_MAX_RADIUS) return []

        return texts
            .filter(t => Math.hypot(x - Math.max(t.x, Math.min(x, t.x + t.width)), y - Math.max(t.y, Math.min(y, t.y + t.height))) < r - 2)
            .map((t): [number, string] => [num, t.text])
    })
}

/** Textes qui sortent du `svgViewBox`. */
export function anatomyTextsOutside (svg: string, viewBox: string): string[] {
    const [left = 0, top = 0, width = 0, height = 0] = viewBox.split(/\s+/).map(Number)

    return anatomyTextBoxes(svg)
        .filter(t => t.x < left || t.y < top || t.x + t.width > left + width || t.y + t.height > top + height)
        .map(t => t.text)
}

/** `.a__header / origam-a-header` nomme deux classes : chacune doit retrouver la zone. */
export const anatomyLegendClasses = (cls: string) => cls.split(/[\s/()]+/).map(part => part.replace(/^\./, '')).filter(Boolean)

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
 * lui-même ses `slots` (snippet absent ou sans classe BEM) : la déclaration
 * remplace alors la déduction, sinon le slot gardait aussi la zone racine. Un slot que ni l'une ni l'autre ne place n'a pas de zone.
 * Avec `markers`, une zone dont le schéma ne dessine pas la pastille est écartée :
 * on ne promet pas un surlignage que personne ne verrait.
 */
export function anatomySlotZones (code: string, legend: readonly IComponentAnatomyLegendItem[], markers?: ReadonlySet<number>): Record<string, number[]> {
    const numByClass = new Map(legend.flatMap(item => anatomyLegendClasses(item.cls).map((cls): [string, number] => [cls, item.num])))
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

    for (const name of legend.flatMap(item => item.slots ?? [])) delete zones[name]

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

/** Seules les paires `<code>…</code>` restent des balises : un `<code>` cité dans le texte, jamais refermé, avalait la suite de la page (#2114). */
export const sanitizeAnatomyHtml = (html: string) => html
    .replaceAll('<', '&lt;')
    .replace(/&lt;code>((?:(?!&lt;code>).)*?)&lt;\/code>/gis, '<code>$1</code>')
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')

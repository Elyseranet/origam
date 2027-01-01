/**
 * reference-translation.util.ts — server-side translation of the reference
 * texts (#325). Pure: it lists every translatable text of a mapped entry (each
 * `<x>Fallback`, symbol descriptions, anatomy drawing texts) and writes the
 * translations over the English.
 *
 * The key is the sibling `<x>Key`; without one, the convention of
 * scripts/key-convention.mjs rebuilt from kind, slug and name, else the kind,
 * slug, field and hash of the text. A key shared by several English texts is
 * stored once per text as `<key>~<hash>`. Texts without a translation, or whose
 * English changed since it was translated (hash mismatch), stay in English.
 *
 * Relative imports: this util is also bundled by Nitro.
 */

import { createHash } from 'node:crypto'

import { KIND_NAMESPACE } from '../consts/key-convention.const'
import type { IReferenceTranslation, IReferenceTranslationSlot } from '../interfaces/reference-translation.interface'

export const translationSourceHash = (english: string): string =>
    createHash('sha1').update(english).digest('hex').slice(0, 12)

function snake (name: string): string {
    return String(name)
        .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1_$2')
        .replace(/[^A-Za-z0-9]+/g, '_')
        .replace(/^_|_$/g, '')
        .toLowerCase()
}

const catalogKey = (kind: string, slug: string) =>
    `${KIND_NAMESPACE[kind as keyof typeof KIND_NAMESPACE]}.catalog.${snake(slug)}.description`

/** `bgColor~1a2b…`: the row of a key that several English texts share. */
export const sharedTranslationKey = (key: string, english: string): string => `${key}~${translationSourceHash(english)}`

/** Accepts a catalog entry, a full doc or a neighbour card of `kind`. */
const NOTE_PATTERN = /(<text\b[^>]*\bdata-i18n-key="([^"]+)"[^>]*>)([^<]*)/g

const escapeText = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const unescapeText = (value: string) => value.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&')

/** Prose drawn inside the anatomy SVG (`<text data-i18n-key>`): each one reads and writes its own text in the string. */
function anatomyNoteSlots (anatomy: any): IReferenceTranslationSlot[] {
    return [...String(anatomy.svg ?? '').matchAll(NOTE_PATTERN)].map((match) => {
        const key = match[2]!
        const target = {
            get fallback (): string {
                const found = [...String(anatomy.svg).matchAll(NOTE_PATTERN)].find(note => note[2] === key)
                return unescapeText(found?.[3] ?? '')
            },
            set fallback (value: string) {
                anatomy.svg = String(anatomy.svg).replace(NOTE_PATTERN, (note, open: string, found: string) => found === key ? open + escapeText(value) : note)
            }
        }
        return { key, target, field: 'fallback' }
    })
}

export function referenceTranslationSlots (kind: string, doc: any): IReferenceTranslationSlot[] {
    const out: IReferenceTranslationSlot[] = []
    const ns = KIND_NAMESPACE[kind as keyof typeof KIND_NAMESPACE]
    const slug = snake(doc.slug)

    const add = (target: any, key: string, field = 'descriptionFallback') => {
        if (target[field]) out.push({ key: target.descriptionKey || key, target, field })
    }
    // `returns` is a list everywhere but on a util, where it is a single row.
    const rows = (value: any): any[] => Array.isArray(value) ? value : value ? [value] : []
    const addRows = (value: any, key: (label: string) => string) => {
        for (const row of rows(value)) add(row, key(snake(row.label ?? '')))
    }

    add(doc, catalogKey(kind, doc.slug))
    addRows(doc.props, name => `${ns}.${slug}.props.${name}.description`)
    addRows(doc.emits, name => `${ns}.${slug}.emits.${name}.description`)
    addRows(doc.slots, name => `${ns}.${slug}.slots.${name}.description`)
    addRows(doc.params, name => `${ns}.detail.${slug}.param_${name}`)
    addRows(doc.returns, name => `${ns}.detail.${slug}.${name ? `return_${name}` : 'returns'}`)
    for (const symbol of rows(doc.symbols)) {
        const base = `${ns}.detail.${slug}.symbol_${snake(symbol.name)}`
        add(symbol, base, 'description')
        addRows(symbol.params, name => `${base}_param_${name}`)
        addRows(symbol.returns, name => `${base}_return_${name}`)
    }

    // The anatomy drawing texts have no key column; the page asks `t()` for these.
    if (doc.anatomy) {
        for (const [field, part] of [['svgTitle', 'svg_title'], ['svgDesc', 'svg_desc'], ['figcaption', 'figcaption']] as const) {
            if (doc.anatomy[field]) out.push({ key: `${ns}.${slug}.anatomy.${part}`, target: doc.anatomy, field })
        }
        out.push(...anatomyNoteSlots(doc.anatomy))
    }

    // Every other `<x>Fallback` of the entry, wherever it sits.
    const listed = new Map(out.map(slot => [slot.target, slot.field]))
    const walk = (node: any): void => {
        if (!node || typeof node !== 'object') return
        for (const [field, value] of Object.entries(node)) {
            const pair = /^(?:(.+)F|f)allback$/.exec(field)
            if (!pair) walk(value)
            else if (typeof value === 'string' && value && listed.get(node) !== field) {
                const key = node[pair[1] ? `${pair[1]}Key` : 'key']
                    || `${ns}.detail.${slug}.${snake(pair[1] ?? 'text')}_${translationSourceHash(value)}`
                out.push({ key, target: node, field })
            }
        }
    }
    walk(doc)

    return out
}

/** Writes each up-to-date translation in place; the others keep their English text. */
export function applyReferenceTranslations (slots: IReferenceTranslationSlot[], translations: ReadonlyMap<string, IReferenceTranslation>): void {
    // Hashes are all taken before any write: several slots can share one target.
    const fresh = slots.flatMap(({ key, target, field }) => {
        const hash = translationSourceHash(target[field])
        const found = [translations.get(sharedTranslationKey(key, target[field])), translations.get(key)]
            .find(t => t?.value && t.sourceHash === hash)
        return found ? [{ target, field, value: found.value }] : []
    })
    for (const { target, field, value } of fresh) target[field] = value
}

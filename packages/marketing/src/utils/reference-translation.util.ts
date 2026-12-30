/**
 * reference-translation.util.ts — server-side translation of the reference
 * descriptions (#325). Pure: it lists the translatable descriptions of a mapped
 * entry and writes the translations over the English `descriptionFallback`.
 *
 * The key is the row's `descriptionKey`, or, when the row has none (every
 * composable), the one of scripts/key-convention.mjs rebuilt from kind, slug and
 * name. Rows without a translation keep the English text.
 *
 * Relative imports: this util is also bundled by Nitro.
 */

import { KIND_NAMESPACE } from '../consts/key-convention.const'
import type { IReferenceTranslationSlot } from '../interfaces/reference-translation.interface'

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

/** Accepts a catalog entry, a full doc or a neighbour card of `kind`. */
export function referenceTranslationSlots (kind: string, doc: any): IReferenceTranslationSlot[] {
    const out: IReferenceTranslationSlot[] = []
    const ns = KIND_NAMESPACE[kind as keyof typeof KIND_NAMESPACE]
    const slug = snake(doc.slug)

    const add = (target: any, key: string, field: IReferenceTranslationSlot['field'] = 'descriptionFallback') => {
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

    return out
}

/** Writes each found translation in place; the others keep their English text. */
export function applyReferenceTranslations (slots: IReferenceTranslationSlot[], translations: ReadonlyMap<string, string>): void {
    for (const { key, target, field } of slots) {
        const value = translations.get(key)
        if (value) target[field] = value
    }
}

/**
 * reference-mappers-rows.spec.ts — les lignes `kind_extra` (exposed / cssVars /
 * tokens) deviennent des IReferenceRow (§4.4–4.6), et une référence de type
 * sans page n'est jamais un lien (§4.2). Formes copiées du seed.
 */
import { describe, expect, it } from 'vitest'

import { dropDeadTypeRef, mapCssVarRow, mapExposedRow, mapTokenRow } from '~/utils/reference-mappers.util'
import { isCallableType, referenceTypePath } from '~/utils/reference-row.util'

describe('lignes kind_extra → IReferenceRow', () => {
    it('exposed : `name` devient le libellé, le type reste', () => {
        expect(mapExposedRow({ name: 'load', type: '() => void', descriptionKey: 'k', descriptionFallback: 'Injects.' }))
            .toEqual({ label: 'load', type: '() => void', descriptionKey: 'k', descriptionFallback: 'Injects.' })
    })

    it('cssVars : `name` → libellé, `defaultValue` → valeur, aucun type', () => {
        const row = mapCssVarRow({ name: '--origam-alert---color', defaultValue: '{color.text.primary}', descriptionKey: 'k', descriptionFallback: 'Foreground.' })
        expect(row).toEqual({ label: '--origam-alert---color', value: '{color.text.primary}', descriptionKey: 'k', descriptionFallback: 'Foreground.' })
        expect(row.type).toBeUndefined()
    })

    it('tokens : `tokenPath` → libellé, valeur gardée, type CSS écarté', () => {
        expect(mapTokenRow({ type: 'color', value: 'var(--origam-color__surface---disabled)', tokenPath: '--origam-alert---background-color', descriptionKey: 'k', descriptionFallback: 'Background.' }))
            .toEqual({ label: '--origam-alert---background-color', value: 'var(--origam-color__surface---disabled)', descriptionKey: 'k', descriptionFallback: 'Background.' })
    })

    it('une ligne déjà au format `label` est respectée', () => {
        expect(mapExposedRow({ label: 'focus', name: 'ignored', descriptionFallback: '' }).label).toBe('focus')
    })
})

describe('dropDeadTypeRef', () => {
    const known = new Set(['type:color', 'enum:size'])

    it('garde une référence qui a sa page', () => {
        const row = { type_kind: 'type', type_slug: 'color' }
        expect(dropDeadTypeRef(row, 'type_kind', 'type_slug', known)).toBe(row)
    })

    it('rend primitive une référence sans page (TColor slugué t-color)', () => {
        expect(dropDeadTypeRef({ type_label: 'TColor', type_kind: 'type', type_slug: 't-color' }, 'type_kind', 'type_slug', known))
            .toEqual({ type_label: 'TColor', type_kind: 'primitive', type_slug: '' })
    })

    it('laisse les primitifs tranquilles', () => {
        const row = { payload_kind: 'primitive', payload_slug: '' }
        expect(dropDeadTypeRef(row, 'payload_kind', 'payload_slug', known)).toBe(row)
    })
})

describe('referenceTypePath / isCallableType', () => {
    it('un enum mène à /enums, un type à /types, un primitif nulle part', () => {
        expect(referenceTypePath('enum', 'size')).toBe('/enums/size')
        expect(referenceTypePath('type', 'color')).toBe('/types/color')
        expect(referenceTypePath('primitive', 'x')).toBe('')
        expect(referenceTypePath('type', '')).toBe('')
    })

    it('reconnaît un membre appelable', () => {
        expect(isCallableType('<T extends object>(props: T) => Partial<T>')).toBe(true)
        expect(isCallableType('Ref<string>')).toBe(false)
        expect(isCallableType(undefined)).toBe(false)
    })
})

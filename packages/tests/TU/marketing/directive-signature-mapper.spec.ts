/*
 * #1685 — la bande « Accepted binding forms » ne s'affichait jamais : le
 * mappeur lisait `entry.definition` (null) au lieu de `entry.signature`, où
 * `doc-to-rows.ts` range `signatureCode`. Rejoué sur les 6 directives du seed.
 */
import { describe, expect, it } from 'vitest'

import seed from '../../../marketing/src/assets/seed/directive.json'
import { mapDirectiveDoc } from '~/utils/reference-mappers.util'

const children = { args: [], modifiers: [], examples: [], relations: [], descriptionsBySlug: {} }

describe('mapDirectiveDoc — signature', () => {
    it('le seed porte 6 directives', () => {
        expect(seed.entries).toHaveLength(6)
    })

    it.each(seed.entries.map((e: any) => [e.entry.slug, e] as const))('%s : signatureCode et signatureSummary renseignés', (_slug, row: any) => {
        const doc = mapDirectiveDoc(row.entry, children as any)
        expect(doc.signatureCode).toBe(row.entry.signature)
        expect(doc.signatureCode.length).toBeGreaterThan(0)
        expect(doc.signatureSummary).toBe(row.entry.kind_extra.signatureSummary)
        expect(doc.signatureSummary.length).toBeGreaterThan(0)
    })
})

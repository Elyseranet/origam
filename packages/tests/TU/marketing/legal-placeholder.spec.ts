/**
 * legal-placeholder.spec.ts — une variable serveur Coolify restée à « A_COMPLETER »
 * est traitée comme vide : la ligne est omise en production au lieu d'afficher le texte brut.
 */
import { describe, expect, it, vi } from 'vitest'

async function rows (legal: Record<string, string>, dev = false) {
    vi.resetModules()
    vi.stubGlobal('useRuntimeConfig', () => ({ public: { legal } }))
    vi.doMock('../../../marketing/src/composables/useT', () => ({ useT: () => ({ t: (_k: string, f: string) => f }) }))
    ;(import.meta as any).dev = dev
    const { useLegal } = await import('../../../marketing/src/composables/useLegal')
    return useLegal().publisherRows
}

describe('useLegal — valeurs « à compléter » des variables serveur', () => {
    it('omet en production une valeur A_COMPLETER, simple ou répétée', async () => {
        const keys = (await rows({ name: 'Arnaud Prioul', capital: 'A_COMPLETER', rcs: 'A_COMPLETERA_COMPLETER', vat: 'a_completer' })).map(r => r.key)
        expect(keys).toContain('name')
        expect(keys).not.toContain('capital')
        expect(keys).not.toContain('rcs')
        expect(keys).not.toContain('vat')
    })

    it('garde une vraie valeur intacte', async () => {
        const r = (await rows({ siren: '107 123 226' })).find(x => x.key === 'siren')
        expect(r?.value).toBe('107 123 226')
        expect(r?.isMissing).toBe(false)
    })
})

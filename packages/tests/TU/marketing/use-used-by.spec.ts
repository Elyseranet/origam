/*
 * #1685 §5.3 — au-delà de 12 références, « 12 des N références » + « Voir les N ».
 * Aucune donnée réelle ne dépasse 12 (max mesuré : 10) : la branche repliée
 * n'est couverte que par une donnée fabriquée ici.
 */
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'
import { createI18n } from 'vue-i18n'

import en from '../../../marketing/src/assets/locales/en.json'
import fr from '../../../marketing/src/assets/locales/fr.json'
import { useUsedBy } from '~/composables/useUsedBy'

// `useT` lit les textes surchargés (#1544) dans un `useState` de Nuxt, absent hors Nuxt.
vi.stubGlobal('useState', (_key: string, init: () => unknown) => ref(init()))

const make = (n: number) => ref(Array.from({ length: n }, (_, i) => i))

function setup (locale: 'en' | 'fr', items = make(13)) {
    let result!: ReturnType<typeof useUsedBy<number>>
    const i18n = createI18n({ legacy: false, locale, messages: { en, fr } })
    mount(defineComponent({ setup () { result = useUsedBy(items); return () => null } }), { global: { plugins: [i18n] } })
    return { u: result, items }
}

describe('useUsedBy — repli au-delà de 12', () => {
    it('affiche tout jusqu\'à 12, sans repli', () => {
        const { u } = setup('en', make(12))
        expect(u.isCollapsible.value).toBe(false)
        expect(u.shown.value).toHaveLength(12)
    })

    it('en : 13 références → 12 affichées, « 12 of 13 references », « Show all 13 »', () => {
        const { u } = setup('en')
        expect(u.shown.value).toHaveLength(12)
        expect(u.countLabel.value).toBe('12 of 13 references')
        expect(u.toggleLabel.value).toBe('Show all 13')
    })

    it('fr : 40 références → « 12 des 40 références » et « Voir les 40 »', () => {
        const { u } = setup('fr', make(40))
        expect(u.countLabel.value).toBe('12 des 40 références')
        expect(u.toggleLabel.value).toBe('Voir les 40')
    })

    it('déplié : tout est affiché ; une autre fiche repart repliée', async () => {
        const { u, items } = setup('fr', make(20))
        u.toggle()
        expect(u.shown.value).toHaveLength(20)
        expect(u.countLabel.value).toBe('20 références')
        items.value = make(25).value
        await nextTick()
        expect(u.isOpen.value).toBe(false)
    })
})

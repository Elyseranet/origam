/*
 * #1633 / #1936 — une fiche sans `sourceFile` n'a pas de lien Source (plutôt qu'un lien mort).
 * Aucune entrée de composable des fixtures n'a de `source_file` vide : le cas ne peut pas être couvert
 * par une donnée réelle, il l'est ici, au niveau du composant qui rend (ou non) le bouton.
 */
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'

import CatalogFicheMeta from '~/components/CatalogFicheMeta.vue'

const passthrough = (tag: string) => defineComponent({ inheritAttrs: true, setup: (_, { slots }) => () => h(tag, slots.default?.()) })
const stubs = { OrigamBtn: passthrough('a'), OrigamChip: passthrough('span'), EnsoCodeBlock: passthrough('code') }

const render = (sourceUrl?: string) => mount(CatalogFicheMeta, {
    props: { kind: 'composable', slug: 'use-x', tags: [], sourceUrl, sourceLabel: 'Source', linksLabel: 'Liens' },
    global: { stubs }
})

describe('CatalogFicheMeta — lien Source', () => {
    it('sans sourceUrl (entrée sans sourceFile) : ni bouton ni navigation', () => {
        const wrapper = render(undefined)
        expect(wrapper.find('[data-cy="composable-source-link"]').exists()).toBe(false)
        expect(wrapper.find('nav').exists()).toBe(false)
    })

    it('avec sourceUrl : le bouton Source pointe dessus', () => {
        const wrapper = render('https://example.test/x.ts')
        const link = wrapper.find('[data-cy="composable-source-link"]')
        expect(link.exists()).toBe(true)
        expect(link.attributes('href')).toBe('https://example.test/x.ts')
    })
})

// #1702 — the playground chrome follows the host's locale: `fr.json` exists and
// is a full translation, `useT` picks the dictionary from the locale it is given
// (argument, then the `<playground locale>` provide), and the mounted playground
// renders French.

import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'

import { createOrigam } from '@origam/origam'

import EN from '../../../playground/src/assets/locales/en.json'
import FR from '../../../playground/src/assets/locales/fr.json'
import Playground from '../../../playground/src/components/Playground/Playground.vue'
import { resolvePlaygroundLocale, useT } from '../../../playground/src/composables/I18n/useT'
import { useComponentRegistry } from '../../../playground/src/composables/Registry/registry.composable'
import { SCENE_VERSION } from '../../../playground/src/consts/Commons/scene.const'
import { HOST_CATALOG_SEED } from '../../../playground/src/host/catalogSeed.const'

const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort()

describe('playground dictionaries (#1702)', () => {
    it('fr.json carries exactly the keys of en.json — names the ones that differ', () => {
        const missingInFr = Object.keys(EN).filter(key => !(key in FR))
        const extraInFr = Object.keys(FR).filter(key => !(key in EN))

        expect({ missingInFr, extraInFr }).toEqual({ missingInFr: [], extraInFr: [] })
    })

    it('every FR value keeps the {placeholders} of its EN twin', () => {
        const drifted = Object.keys(EN).filter(key => typeof (FR as Record<string, string>)[key] === 'string' && placeholders((EN as Record<string, string>)[key]!).join() !== placeholders((FR as Record<string, string>)[key]!).join())

        expect(drifted).toEqual([])
    })

    it('translates the chrome — only the proper nouns and the units stay identical to EN', () => {
        const same = Object.keys(EN).filter(key => (EN as Record<string, string>)[key] === (FR as Record<string, string>)[key])

        // Names (Ada Lovelace, Paris…), loan words (Playground, Snippets, Design…) and the stray `key` entry.
        expect(same.length).toBeLessThan(40)
    })
})

describe('useT locale (#1702)', () => {
    it('narrows a BCP 47 tag to a shipped dictionary, English otherwise', () => {
        expect(resolvePlaygroundLocale('fr-FR')).toBe('fr')
        expect(resolvePlaygroundLocale('FR')).toBe('fr')
        expect(resolvePlaygroundLocale('de')).toBe('en')
        expect(resolvePlaygroundLocale(undefined)).toBe('en')
    })

    it('reads the locale it is given, reactively', () => {
        let locale = 'en'
        const { t } = useT(() => locale)

        expect(t('playground.topbar.catalog_button')).toBe('Catalog')
        locale = 'fr'
        expect(t('playground.topbar.catalog_button')).toBe('Catalogue')
        expect(t('playground.drawer.props_count', '', { count: 3 })).toBe('3 props')
    })
})

describe('Playground locale prop (#1702)', () => {
    const registry = useComponentRegistry({ definitions: HOST_CATALOG_SEED, loaders: {} })
    const scene = { version: SCENE_VERSION, roots: [], selectedInstanceId: null }
    const catalogButton = (locale?: string) => {
        const wrapper = mount({ render: () => h(Playground, { scene, registry, locale }) }, { global: { plugins: [createOrigam()] } })
        const text = wrapper.find('[data-cy="playground-catalog-open"]').text()

        wrapper.unmount()

        return text
    }

    it('renders the topbar in French when the host passes fr', () => {
        expect(catalogButton('fr')).toContain('Catalogue')
        expect(catalogButton()).toContain('Catalog')
        expect(catalogButton()).not.toContain('Catalogue')
    })
})

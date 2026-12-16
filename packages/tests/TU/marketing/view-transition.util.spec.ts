import { afterEach, describe, expect, it } from 'vitest'
import { clearHeroTransition, markHeroTransition, transitionTypeOfLink } from '../../../marketing/src/utils/view-transition.util'

afterEach(() => {
    document.body.innerHTML = ''
})

describe('markHeroTransition', () => {
    const tileHtml = (name: string) => `<article id="${ name }"><span class="catalog-tile__plate"></span><h3 class="catalog-tile__name"></h3></article>`

    it('nomme le nom de la carte cliquée (pas la planche), et d\'elle seule', () => {
        document.body.innerHTML = tileHtml('a') + tileHtml('b')

        markHeroTransition(document.getElementById('a'))
        markHeroTransition(document.getElementById('b'))

        const named = [...document.querySelectorAll<HTMLElement>('[data-vt-hero]')]

        expect(named.map(el => el.style.getPropertyValue('view-transition-name'))).toEqual(['hero-title'])
        expect(named.every(el => document.getElementById('b')!.contains(el))).toBe(true)
    })

    it('retire les noms quand on les efface', () => {
        document.body.innerHTML = tileHtml('a')
        markHeroTransition(document.getElementById('a'))
        clearHeroTransition()
        expect(document.querySelectorAll('[data-vt-hero]').length).toBe(0)
    })
})

describe('transitionTypeOfLink', () => {
    it('lit le sens d\'un lien précédent / suivant et ignore les autres', () => {
        const link = (rel: string | null) => {
            const a = document.createElement('a')

            if (rel) a.setAttribute('rel', rel)

            return a
        }

        expect(transitionTypeOfLink(link('next'))).toBe('next')
        expect(transitionTypeOfLink(link('prev'))).toBe('prev')
        expect(transitionTypeOfLink(link('noopener'))).toBeNull()
        expect(transitionTypeOfLink(link(null))).toBeNull()
    })
})

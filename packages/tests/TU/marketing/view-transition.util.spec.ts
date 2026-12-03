import { afterEach, describe, expect, it, vi } from 'vitest'
import { clearHeroTransition, markHeroTransition, runViewTransition, tileTransitionName, transitionTypeOfLink } from '../../../marketing/src/utils/view-transition.util'

afterEach(() => {
    document.body.innerHTML = ''
    vi.unstubAllGlobals()
    Reflect.deleteProperty(document, 'startViewTransition')
})

const stubReducedMotion = (matches: boolean) => vi.stubGlobal('matchMedia', () => ({ matches }))

describe('runViewTransition', () => {
    it('met à jour tout de suite quand l\'API n\'existe pas', async () => {
        stubReducedMotion(false)

        const update = vi.fn()

        await runViewTransition(update)
        expect(update).toHaveBeenCalledTimes(1)
    })

    it('passe par document.startViewTransition quand il existe', async () => {
        stubReducedMotion(false)

        const update = vi.fn()
        const start = vi.fn((callback: () => Promise<void>) => ({ updateCallbackDone: callback() }))

        Object.defineProperty(document, 'startViewTransition', { value: start, configurable: true })
        await runViewTransition(update)
        expect(start).toHaveBeenCalledTimes(1)
        expect(update).toHaveBeenCalledTimes(1)
    })

    it('ne lance aucune transition quand `enabled` est faux', async () => {
        stubReducedMotion(false)

        const update = vi.fn()
        const start = vi.fn()

        Object.defineProperty(document, 'startViewTransition', { value: start, configurable: true })
        await runViewTransition(update, false)
        expect(start).not.toHaveBeenCalled()
        expect(update).toHaveBeenCalledTimes(1)
    })

    it('ne lance aucune transition sous prefers-reduced-motion', async () => {
        stubReducedMotion(true)

        const update = vi.fn()
        const start = vi.fn()

        Object.defineProperty(document, 'startViewTransition', { value: start, configurable: true })
        await runViewTransition(update)
        expect(start).not.toHaveBeenCalled()
        expect(update).toHaveBeenCalledTimes(1)
    })
})

describe('tileTransitionName', () => {
    it('rend un identifiant CSS unique par carte', () => {
        expect(tileTransitionName('text-field')).toBe('tile-text-field')
        expect(tileTransitionName('a.b c')).toBe('tile-a-b-c')
    })
})

describe('markHeroTransition', () => {
    const tileHtml = (name: string) => `<article id="${ name }"><span class="catalog-tile__plate"></span><h3 class="catalog-tile__name"></h3></article>`

    it('nomme la planche et le nom de la carte cliquée, et d\'elle seule', () => {
        document.body.innerHTML = tileHtml('a') + tileHtml('b')

        markHeroTransition(document.getElementById('a'))
        markHeroTransition(document.getElementById('b'))

        const named = [...document.querySelectorAll<HTMLElement>('[data-vt-hero]')]

        expect(named.map(el => el.style.getPropertyValue('view-transition-name'))).toEqual(['hero-plate', 'hero-title'])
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

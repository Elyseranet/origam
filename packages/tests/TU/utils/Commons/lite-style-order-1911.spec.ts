/*********************************************************
 * #1911 — en `lite`, les blocs `<style>` des thèmes restent après toute
 * feuille ajoutée plus tard (chunk paresseux, style de dev)
 ********************************************************/
import { afterEach, describe, expect, it } from 'vitest'

import { applyTheme } from '../../../../ds/src/utils/Commons/apply-theme.util'
import { keepThemeStylesLast } from '../../../../ds/src/utils/Commons/lite-style-order.util'

const flush = () => new Promise((resolve) => setTimeout(resolve, 0))
const order = () => [...document.head.children].map((n) => n.id || n.getAttribute('href') || n.tagName)

describe('keepThemeStylesLast (#1911)', () => {
    let observer: MutationObserver | null = null
    afterEach(() => {
        observer?.disconnect()
        document.head.innerHTML = ''
    })

    it('une feuille ajoutée après les thèmes repasse devant eux', async () => {
        observer = keepThemeStylesLast(document)
        applyTheme({cssVars: {'--origam-btn---color': 'red'}})
        applyTheme({name: 'cartoon', cssVars: {'--origam-btn---color': 'blue'}})
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = '/lazy.css'
        document.head.appendChild(link)
        const dev = document.createElement('style')
        dev.id = 'dev'
        document.head.appendChild(dev)
        await flush()
        expect(order()).toEqual(['/lazy.css', 'dev', 'origam-theme', 'origam-theme-cartoon'])
    })

    it('témoin : sans l\'observateur, la feuille reste après les thèmes', async () => {
        applyTheme({name: 'cartoon', cssVars: {'--origam-btn---color': 'blue'}})
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = '/lazy.css'
        document.head.appendChild(link)
        await flush()
        expect(order()).toEqual(['origam-theme-cartoon', '/lazy.css'])
    })
})

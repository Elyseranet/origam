/**
 * #2114 — les textes d'anatomie passent par `v-html` : une balise `<code>` citée sans être refermée
 * déplaçait toute la fin de la page `/components/code` et cassait l'hydratation.
 */
import { describe, expect, it } from 'vitest'

import { sanitizeAnatomyHtml } from '~/utils/anatomy-slot.util'

import fr from '../../../marketing/src/assets/locales/fr.json'
import component from '../../../marketing/src/assets/seed/component.json'

const strings = (node: unknown): string[] => typeof node === 'string'
    ? [node]
    : node && typeof node === 'object' ? Object.values(node).flatMap(strings) : []

const anatomyTexts = [
    ...component.entries.flatMap(({ entry }) => {
        const anatomy = (entry as { kind_extra?: { anatomy?: { figcaption?: string, legend?: unknown } } }).kind_extra?.anatomy
        return strings([anatomy?.figcaption, anatomy?.legend])
    }),
    ...Object.values(fr.components).flatMap(doc => strings((doc as { anatomy?: unknown }).anatomy))
]

describe('sanitizeAnatomyHtml (#2114)', () => {
    it.each([
        ['garde une paire', 'the <code>tag</code> prop', 'the <code>tag</code> prop'],
        ['échappe un <code> jamais refermé', 'the <pre><code> pair', 'the &lt;pre>&lt;code> pair'],
        ['échappe un </code> orphelin', 'end </code> here', 'end &lt;/code> here'],
        ['ne referme pas un <code> cité sur la paire suivante', '<code> reads <code>lang</code>', '&lt;code> reads <code>lang</code>'],
        ['échappe les autres balises, même dans une paire', '<code><img src=x></code>', '<code>&lt;img src=x></code>']
    ])('%s', (_name, html, expected) => {
        expect(sanitizeAnatomyHtml(html)).toBe(expected)
    })

    it('rend chaque texte du site sans balise laissée ouverte', () => {
        expect(anatomyTexts.length).toBeGreaterThan(1000)

        const broken = anatomyTexts.filter((text) => {
            const html = sanitizeAnatomyHtml(text)
            const host = document.createElement('div')
            host.innerHTML = html
            return host.querySelectorAll('code').length !== (html.match(/<\/code>/g) ?? []).length
        })

        expect(broken).toEqual([])
    })
})

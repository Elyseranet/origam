import { describe, expect, it } from 'vitest'

import { checkSiteTextValue, flattenMessages, interpolateSiteText, siteTextKeys } from '~/utils/site-text.util'

const messages = flattenMessages({ home: { hero: { title: 'T' } }, a11y: { themes_tooling: 'x', search: 's' }, nav: { home: 'H' } })

describe('site-text.util (#1544)', () => {
    it('ne rend modifiables que les clés de la page', () => {
        expect(siteTextKeys('home', messages)).toEqual(['home.hero.title', 'a11y.themes_tooling'])
        expect(siteTextKeys('nope', messages)).toEqual([])
        expect(siteTextKeys('toString', messages)).toEqual([])
    })

    it('refuse le vide, le trop long et un placeholder perdu', () => {
        expect(checkSiteTextValue('  ', 'a')).toBe('empty')
        expect(checkSiteTextValue('x'.repeat(1001), 'a')).toBe('too_long')
        expect(checkSiteTextValue('types', '{count} types')).toBe('placeholder_missing')
        expect(checkSiteTextValue('{count} @ | {', '{count} types')).toBeNull()
    })

    it('interpole les noms connus et laisse le reste tel quel', () => {
        expect(interpolateSiteText('{count} a@b | {x} {count}', { count: '$&' })).toBe('$& a@b | {x} $&')
    })
})

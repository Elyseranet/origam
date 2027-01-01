import { describe, expect, it } from 'vitest'
import en from '../../../marketing/src/assets/locales/en.json'
import fr from '../../../marketing/src/assets/locales/fr.json'
import { flattenMessages } from '../../../marketing/src/utils/site-text.util'

/** #2089 — a product count is measured by build-stats, never typed in a locale. */
const TYPED_COUNT = /\b\d{2,}\+?(\s+[\p{L}-]+){0,2}?\s+(component|composant|famil|sc[eè]ne|stor|chart|graph|composable)/iu

describe.each([['en', en], ['fr', fr]])('marketing locale %s', (_locale, messages) => {
    it('holds no typed product count', () => {
        const typed = Object.entries(flattenMessages(messages))
            // changelog entries are history, admin.* are form hints
            .filter(([key, value]) => !/^(changelog|admin)\./.test(key) && TYPED_COUNT.test(value))
        expect(typed).toEqual([])
    })
})

import { readdirSync, readFileSync } from 'node:fs'
import { extname, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

import en from '~/assets/locales/en.json'
import { SITE_TEXT_PAGES } from '~/consts/site-text.const'
import { flattenMessages, siteTextKeys, siteTextMatches } from '~/utils/site-text.util'

const SRC = resolve(__dirname, '../../../marketing/src')
const source = readdirSync(SRC, { recursive: true, encoding: 'utf8' })
    .filter(file => ['.ts', '.vue'].includes(extname(file)) && !file.startsWith('assets'))
    .map(file => readFileSync(resolve(SRC, file), 'utf8'))
    .join('\n')
/** Clés construites à l'exécution (`t(\`theming.theme_part.${ x }\`)`). */
const DYNAMIC = ['theming.theme_group.', 'theming.theme_part.', 'theming.preset.', 'legal_notice.field_']
const messages = flattenMessages(en)

describe('pages éditoriales modifiables (#1544)', () => {
    it.each(Object.entries(SITE_TEXT_PAGES))('%s : au moins une clé, aucun préfixe mort', (page, { prefixes }) => {
        expect(siteTextKeys(page, messages).length).toBeGreaterThan(0)
        expect(prefixes.filter(prefix => !Object.keys(messages).some(key => key.startsWith(prefix)))).toEqual([])
    })

    it.each(Object.keys(SITE_TEXT_PAGES))('%s : chaque clé proposée est lue par le code', (page) => {
        const unread = siteTextKeys(page, messages).filter(key => !DYNAMIC.some(prefix => key.startsWith(prefix))
            // `tn()` ne nomme que la base des formes `.one` / `.other`. La clé doit être entre quotes :
            // `a.title` ne compte pas comme lue parce que `a.title_line1` l'est.
            && ![key, key.replace(/\.(one|other)$/, '')].some(name => [`'`, '"', '`'].some(quote => source.includes(`${ quote }${ name }${ quote }`))))
        expect(unread).toEqual([])
    })

    it('filtre sur la clé, le texte d\'origine ou le texte saisi, sans casse', () => {
        const item = { key: 'a.title', locales: { en: { original: 'Hello', value: null }, fr: { original: 'Bonjour', value: 'Salut' } } }
        for (const query of ['', ' TITLE ', 'bonj', 'salu']) expect(siteTextMatches(item, query), query).toBe(true)
        expect(siteTextMatches(item, 'nope')).toBe(false)
    })
})

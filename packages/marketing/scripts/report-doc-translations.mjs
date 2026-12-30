/**
 * report-doc-translations.mjs — lists the stale translations (English changed
 * since) and the visible keys without translation (#325). Reads the versioned
 * fixtures and seed, no database. Information only: always exits 0.
 *
 * Run it after `docs:sync` / `docs:dump`: npm run docs:translations
 */

import fs from 'node:fs'

import { DOC_TRANSLATION_LOCALES } from '../src/consts/db.const.ts'
import { seedTranslationTexts } from '../src/utils/reference-seed-slots.util.ts'
import { sharedTranslationKey, translationSourceHash } from '../src/utils/reference-translation.util.ts'

const readJson = path => JSON.parse(fs.readFileSync(new URL(`../src/assets/${path}.json`, import.meta.url), 'utf8'))

const flatKeys = (node, prefix = '') => new Set(Object.entries(node).flatMap(([k, v]) =>
    typeof v === 'string' ? [prefix + k] : [...flatKeys(v, `${prefix}${k}.`)]))

const texts = seedTranslationTexts(kind => readJson(`seed/${kind}`))

for (const locale of DOC_TRANSLATION_LOCALES) {
    const translations = readJson(`seed/doc-translation.${locale}`)
    // A key of the locale file is translated by the page itself: no row needed.
    const inLocaleFile = flatKeys(readJson(`locales/${locale}`))
    const missing = new Set()
    const stale = new Set()
    let total = 0

    for (const { key, english } of texts) {
        if (inLocaleFile.has(key)) continue
        total++
        const found = translations[sharedTranslationKey(key, english)] ?? translations[key]
        if (!found?.value) missing.add(key)
        else if (found.sourceHash !== translationSourceHash(english)) stale.add(key)
    }

    for (const [label, keys] of [['périmée(s)', stale], ['manquante(s)', missing]]) {
        console.log(`[${locale}] ${keys.size} traduction(s) ${label} sur ${total} textes visibles`)
        for (const key of keys) console.log(`  ${key}`)
    }
}

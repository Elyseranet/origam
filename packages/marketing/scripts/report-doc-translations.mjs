/**
 * report-doc-translations.mjs — lists the stale translations (English changed
 * since) and the visible keys without translation (#325). Reads the versioned
 * fixtures and seed, no database. Information only: always exits 0.
 *
 * Run it after `docs:sync` / `docs:dump`: npm run docs:translations
 */

import fs from 'node:fs'

import { DOC_TRANSLATION_LOCALES } from '../src/consts/db.const.ts'
import * as mappers from '../src/utils/reference-mappers.util.ts'
import { referenceTranslationSlots, translationSourceHash } from '../src/utils/reference-translation.util.ts'

const readSeed = name => JSON.parse(fs.readFileSync(new URL(`../src/assets/seed/${name}.json`, import.meta.url), 'utf8'))

const english = new Map()
for (const [kind, mapDoc] of [['component', mappers.mapComponentDoc], ['composable', mappers.mapComposableDoc]]) {
    const { entries } = readSeed(kind)
    const descriptionsBySlug = new Map(entries.map(e => [e.entry.slug, e.entry]))
    for (const f of entries) {
        const doc = mapDoc(f.entry, { ...f, examples: [], relations: f.relations ?? [], descriptionsBySlug })
        for (const slot of referenceTranslationSlots(kind, doc)) english.set(slot.key, slot.target[slot.field])
    }
}

for (const locale of DOC_TRANSLATION_LOCALES) {
    const translations = readSeed(`doc-translation.${locale}`)
    const missing = [...english.keys()].filter(key => !translations[key]?.value)
    const stale = [...english].filter(([key, text]) =>
        translations[key]?.value && translations[key].sourceHash !== translationSourceHash(text),
    ).map(([key]) => key)

    for (const [label, keys] of [['périmée(s)', stale], ['manquante(s)', missing]]) {
        console.log(`[${locale}] ${keys.length} traduction(s) ${label} sur ${english.size} clés visibles`)
        for (const key of keys) console.log(`  ${key}`)
    }
}

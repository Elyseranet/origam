/**
 * i18n-values.mjs — FR values left in English, part of check 4 of i18n-check.mjs (#319).
 *
 * These two heuristics catch forgotten words. They do NOT prove translation
 * quality: only a word-by-word proofreading of the FR values does.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ANGLICISMS, IDENTICAL_ALLOWED_VALUES, IDENTICAL_ALLOWED_WORDS, PRODUCT_NAMES } from '../src/consts/i18n-check.const.ts'

const componentNames = fs.readdirSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../ds/src/components'))
const allowedWords = new Set([...IDENTICAL_ALLOWED_WORDS, ...componentNames])

// Markup, code and placeholders are not prose.
const stripMarkup = (value) => value
    .replace(/<code>.*?<\/code>|&lt;.*?&gt;|`[^`]*`|<[^>]*>|\{[^{}]*\}/gs, ' ')

// Words of the prose only: `grid-area`, `brand-a.json`, `#default` or `update:modelValue` are identifiers.
function proseWords(value) {
    return stripMarkup(value)
        .replace(PRODUCT_NAMES, ' ')
        // « la prop loading » names a prop.
        .replace(/\bprops? [a-z]+/g, ' ')
        .split(/[\s'’]+/)
        .map((token) => token.replace(/^[^\p{L}\p{N}#.-]+|[^\p{L}\p{N}]+$/gu, ''))
        .filter((token) => token.length > 1 && !/[^\p{L}]/u.test(token))
}

// camelCase / PascalCase identifiers and acronyms are written the same in both languages.
const isTechnical = (word) => /\p{Ll}\p{Lu}/u.test(word) || word === word.toUpperCase()

export function findIdenticalValues(en, fr) {
    return Object.keys(en)
        .filter((key) => typeof en[key] === 'string' && en[key] === fr[key])
        .filter((key) => !IDENTICAL_ALLOWED_VALUES.has(en[key]))
        .filter((key) => proseWords(en[key]).some((w) => !isTechnical(w) && !allowedWords.has(w) && !allowedWords.has(w.toLowerCase())))
        .map((key) => ({ key, value: en[key] }))
}

export function findAnglicisms(fr) {
    const hits = []

    for (const [key, value] of Object.entries(fr)) {
        if (typeof value !== 'string') continue

        const words = [...new Set(proseWords(value).map((w) => w.toLowerCase()).filter((w) => ANGLICISMS.has(w)))]

        if (words.length) hits.push({ key, words, value })
    }

    return hits
}

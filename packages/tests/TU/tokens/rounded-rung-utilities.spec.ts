// #1567 — every rung `rounded` accepts must have its utility class and its token.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

import { ROUNDED_TOKEN } from '@origam/enums/Commons/rounded.enum'
import { UTILITY_RADIUS_FALLBACK } from '@origam/consts/Commons/spacing.const'

const assets = resolve(__dirname, '../../../ds/src/assets')
const sheets = [
    `${assets}/css/tokens/origam-utilities.css`,
    `${assets}/scss/tokens/_origam-utilities.scss`
].map(f => readFileSync(f, 'utf8'))
const primitive = readFileSync(`${assets}/css/tokens/primitive.css`, 'utf8')

// Rungs come from the TOKEN sheet (source of truth), plus the enum, so a rung declared in either place needs the rest.
const tokenRungs = [...primitive.matchAll(/--origam-radius---([a-z0-9]+):/g)].map(m => m[1])
const rungs = [...new Set<string>([...tokenRungs, ...Object.values(ROUNDED_TOKEN)])]

describe('rounded rungs', () => {
    for (const rung of rungs) {
        it(`"${rung}" has a utility class (css + scss), a fallback and a token`, () => {
            for (const src of sheets) expect(src).toContain(`.origam--rounded-${rung} {`)
            expect(UTILITY_RADIUS_FALLBACK).toHaveProperty([rung])
            expect(Object.values(ROUNDED_TOKEN)).toContain(rung)
            expect(primitive).toContain(`--origam-radius---${rung}:`)
        })
    }
})

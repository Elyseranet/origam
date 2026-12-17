// #1997 — the catalogue must not depend on the build of a bundled .d.ts (vue-router's minified aliases).

import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
// @ts-expect-error plain .mjs script
import { MINIFIED_ALIAS, stableTsType } from '../../../playground/scripts/lib/stable-type.mjs'

const CATALOG = resolve(__dirname, '../../../playground/src/assets/catalog')
const ROUTER_INTERFACE = resolve(__dirname, '../../../ds/src/interfaces/Commons/router.interface.ts')
const TO_RANGE = (() => {
    const text = readFileSync(ROUTER_INTERFACE, 'utf8')
    const start = text.indexOf('to?: RouteLocationRaw')
    return [start, start + 'to?: RouteLocationRaw'.length]
})()

describe('stableTsType', () => {
    it('replaces minified aliases by the declared public name, whatever the alias letters', () => {
        const declarations = [{ file: ROUTER_INTERFACE, range: TO_RANGE }]
        expect(stableTsType('string | Rr | Pr | undefined', declarations)).toBe('RouteLocationRaw | undefined')
        expect(stableTsType('string | Jr | Wr | undefined', declarations)).toBe('RouteLocationRaw | undefined')
    })

    it('leaves a clean type untouched', () => {
        expect(stableTsType('string | TIcon | undefined', [])).toBe('string | TIcon | undefined')
    })
})

describe('committed catalogue', () => {
    it('has no 1-2 letter capitalised identifier in any tsType', () => {
        const offenders: string[] = []

        for (const file of readdirSync(CATALOG)) {
            const json = readFileSync(resolve(CATALOG, file), 'utf8')
            for (const m of json.matchAll(/"tsType": "([^"]*)"/g)) {
                if (MINIFIED_ALIAS.test(m[1])) offenders.push(`${file}: ${m[1]}`)
            }
        }

        expect(offenders).toEqual([])
    })
})

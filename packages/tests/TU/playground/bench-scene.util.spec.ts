// Pins the bench-only scene vocabulary (#1727, lot L0): which native elements
// and test components a scene may name, and which attributes survive.

import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { isBenchName, nativeAttrs, nativeTagOf, testComponentOf } from '../../../playground/src/utils/Commons/bench-scene.util'
import { CATALOG_COMPONENT_NAMES } from '../../../playground/src/utils/Commons/catalog.util'
import { INTERNAL_COMPONENTS } from '../../../ds/src/consts/Commons/commons.const'

describe('nativeTagOf', () => {
    it('resolves an allowlisted element', () => {
        expect(nativeTagOf('html:div')).toBe('div')
        expect(nativeTagOf('html:input')).toBe('input')
    })

    it.each(['html:iframe', 'html:script', 'html:a', 'html:svg', 'html:', 'div', 'OrigamBtn'])('refuses %s', name => {
        expect(nativeTagOf(name)).toBeUndefined()
    })
})

describe('testComponentOf / isBenchName', () => {
    it('only accepts registered test components', () => {
        expect(testComponentOf('test:CalendarDaySlot')).toBe('CalendarDaySlot')
        expect(testComponentOf('OrigamBtn')).toBeUndefined()
        expect(isBenchName('test:CalendarDaySlot', ['CalendarDaySlot'])).toBe(true)
        expect(isBenchName('test:Nope', ['CalendarDaySlot'])).toBe(false)
        expect(isBenchName('html:p', [])).toBe(true)
    })
})

describe('nativeAttrs', () => {
    it('drops event handlers and HTML-injecting keys, keeps the rest', () => {
        expect(nativeAttrs({ id: 'a', 'data-cy': 'x', onclick: 'x()', onClick: 'x()', innerHTML: '<b>', srcdoc: 'x', style: 'color: red' }))
            .toEqual({ id: 'a', 'data-cy': 'x', style: 'color: red' })
    })
})

// G5 — the 8 story targets absent from the catalogue are not missing: 5 are
// INTERNAL_COMPONENTS (#1249, "never in the playground"), 3 are not components.
describe('catalogue scope (G5)', () => {
    it('carries no internal component', () => {
        for (const name of INTERNAL_COMPONENTS) expect(CATALOG_COMPONENT_NAMES).not.toContain(name)
    })

    it('lists the 5 internal story targets in INTERNAL_COMPONENTS', () => {
        expect(INTERNAL_COMPONENTS).toEqual(expect.arrayContaining([
            'OrigamListGroupActivator', 'OrigamVirtualScrollItem', 'OrigamDataTableGroupHeaderRow',
            'OrigamDataTableHeadersCellMobile', 'OrigamListChildren'
        ]))
    })

    it('has no SFC for ColorGradient / Item / Utilities (their stories document other things)', () => {
        const files = readdirSync(resolve(process.cwd(), '../ds/src/components'), { recursive: true }).map(String)

        for (const name of ['OrigamColorGradient', 'OrigamItem', 'OrigamUtilities']) expect(files.some(file => file.endsWith(`${name}.vue`))).toBe(false)
    })
})

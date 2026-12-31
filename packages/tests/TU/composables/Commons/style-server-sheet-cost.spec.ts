/**
 * #1932 — the server-sheet adoption must not walk the DOM at every mount once the
 * server tags are gone, and the ids it gives to adopted tags must never repeat.
 */
import { afterEach, describe, expect, it, vi } from 'vitest'

import { SHARED_STYLE_TAG_ID } from '@origam/consts/Commons/ssr-style.const'
import { acquireSharedStyleRule, releaseSharedServerRule } from '@origam/utils/Commons/shared-style-sheet.util'

const serverTag = (css: string, where: 'append' | 'prepend' = 'append') => {
    const el = document.createElement('style')

    el.id = SHARED_STYLE_TAG_ID
    el.textContent = css
    document.head[where](el)

    return el
}

describe('server sheet adoption (#1932)', () => {
    afterEach(() => {
        document.head.innerHTML = ''
        vi.restoreAllMocks()
    })

    it('does not query the DOM for server tags once all are adopted and removed', () => {
        const server = serverTag('#a { color: red; }')

        acquireSharedStyleRule(document, '#a { color: blue; }')
        releaseSharedServerRule(document, '#a')

        expect(server.isConnected).toBe(false)

        const all = vi.spyOn(document, 'querySelectorAll')

        for (let i = 0; i < 1000; i++) releaseSharedServerRule(document, `#x${i}`)

        expect(all).not.toHaveBeenCalled()
    })

    it('still picks up a server tag that appears later', () => {
        serverTag('#a { color: red; }')
        acquireSharedStyleRule(document, '#a { color: blue; }')
        releaseSharedServerRule(document, '#a')

        const late = serverTag('#b { color: red; }', 'prepend')

        releaseSharedServerRule(document, '#b')

        expect(late.isConnected).toBe(false)
    })

    it('never gives two live adopted tags the same id', () => {
        const first = serverTag('#a { color: red; }')
        const second = serverTag('#b { color: red; }')

        acquireSharedStyleRule(document, '#a { color: blue; }')
        releaseSharedServerRule(document, '#a')

        expect(first.isConnected).toBe(false)
        expect(second.isConnected).toBe(true)

        serverTag('#c { color: red; }', 'prepend')
        releaseSharedServerRule(document, '#nope')

        const ids = Array.from(document.head.querySelectorAll('style')).map((el) => el.id)

        expect(new Set(ids).size).toBe(ids.length)
    })

    it('a rule shared by several ids loses one id at a time and goes with the last (#2081)', () => {
        const server = serverTag('#a, #b, #c {color: red}\n#a {margin: 0}')
        const rules = () => Array.from(server.sheet!.cssRules).map((rule) => (rule as CSSStyleRule).cssText)

        releaseSharedServerRule(document, '#b')
        expect(rules()[0]).toBe('#a, #c { color: red; }')

        releaseSharedServerRule(document, '#a')
        expect(rules()[0]).toBe('#c { color: red; }')
        expect(rules()[1]).not.toContain('margin')
        expect(server.isConnected).toBe(true)

        releaseSharedServerRule(document, '#c')
        expect(server.isConnected).toBe(false)
    })
})

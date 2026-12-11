/**
 * #1092 — the server renders one `<style id="origam-style-…">` per `useStyle()`
 * instance, and the element ids the rules target must be the ones the markup
 * still carries after hydration.
 *
 * #1904 — on the client every rule lives in ONE shared `<style>`: hydration
 * moves the server's rule into it and removes the server's tag, so `<head>`
 * ends with a single origam style tag whatever the number of instances.
 *
 * jsdom has a `document`, so `createOrigam()` would not provide the server
 * collector on its own; the spec provides one by hand, which is exactly what
 * `createOrigam()` does when there is no `document`. The server half is
 * covered under a real `node` environment in `style-ssr.spec.ts`.
 */
import { renderToString } from '@vue/server-renderer'
import { createApp, createSSRApp, h } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { OrigamBtn } from '@origam/components'
import { ORIGAM_SSR_STYLES_KEY, SHARED_STYLE_TAG_ID, SSR_ADOPTED_STYLE_TAG_ID } from '@origam/consts/Commons/ssr-style.const'
import { createOrigam } from '@origam/origam'
import { origamTheme } from '@origam/themes'
import { createSsrStyleCollector } from '@origam/utils/Commons/ssr-styles.util'

const tree = () => h(OrigamBtn, { bgColor: 'primary', rounded: 'xl' }, () => 'Go')

const sharedRules = (): string[] => {
    const el = document.getElementById(SHARED_STYLE_TAG_ID) as HTMLStyleElement | null

    return el?.sheet ? Array.from(el.sheet.cssRules).map((rule) => rule.cssText) : []
}

describe('useStyle — server tag reused at hydration (#1092)', () => {
    afterEach(() => {
        document.head.innerHTML = ''
        document.body.innerHTML = ''
        vi.restoreAllMocks()
    })

    it('keeps the same ids, moves the server rule into the shared sheet, warns about nothing', async () => {
        // ── server half ────────────────────────────────────────────────
        const collector = createSsrStyleCollector()
        const serverApp = createSSRApp({ render: tree })

        serverApp.use(createOrigam({ themes: origamTheme, ssr: true }))
        serverApp.provide(ORIGAM_SSR_STYLES_KEY, collector)

        const html = await renderToString(serverApp)
        const serverEntries = collector.entries()
        const serverRootId = /<button[^>]*\sid="([^"]+)"/.exec(html)![1]

        expect(serverEntries).toHaveLength(1)

        // What the host does with the rules: put them in <head>.
        document.head.innerHTML = `<style id="${SHARED_STYLE_TAG_ID}">${serverEntries.map(({ css }) => css).join('\n')}</style>`

        const container = document.createElement('div')

        container.innerHTML = html
        document.body.appendChild(container)

        // ── client half: hydrate the very same tree ────────────────────
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
        const clientApp = createSSRApp({ render: tree })

        clientApp.use(createOrigam({ themes: origamTheme, ssr: true }))
        clientApp.mount(container)

        // Same id on the element the rule targets.
        expect(container.querySelector('button')!.id).toBe(serverRootId)

        // The server's tag is gone, the shared one holds the rule for that id.
        expect(document.getElementById(SSR_ADOPTED_STYLE_TAG_ID)).toBeNull()
        expect([...document.head.querySelectorAll('style[id^="origam-style-"]')].map((tag) => tag.id))
            .toEqual([SHARED_STYLE_TAG_ID])
        expect(sharedRules().filter((rule) => rule.startsWith(`#${serverRootId} `))).toHaveLength(1)

        const hydrationWarnings = warn.mock.calls.filter((call) => String(call[0]).toLowerCase().includes('hydration'))

        expect(hydrationWarnings).toEqual([])

        clientApp.unmount()

        // Unmount removes the rule.
        expect(sharedRules()).toEqual([])
    })

    it('adopts the ONE server sheet: painted before hydration, one rule per instance after, released on unmount (#1904)', async () => {
        const many = () => h('div', [1, 2, 3].map((i) => h(OrigamBtn, { key: i, bgColor: ['primary', 'danger', 'success'][i - 1] }, () => 'x')))
        const collector = createSsrStyleCollector()
        const serverApp = createSSRApp({ render: many })

        serverApp.use(createOrigam({ themes: origamTheme, ssr: true }))
        serverApp.provide(ORIGAM_SSR_STYLES_KEY, collector)

        const html = await renderToString(serverApp)
        const css = collector.entries().map((e) => e.css)

        document.head.innerHTML = `<style id="${SHARED_STYLE_TAG_ID}">${css.join('\n')}</style>`

        const server = document.getElementById(SHARED_STYLE_TAG_ID) as HTMLStyleElement

        // before hydration the rules already apply
        expect(server.sheet!.cssRules).toHaveLength(3)

        const container = document.createElement('div')

        container.innerHTML = html
        document.body.appendChild(container)

        const app = createSSRApp({ render: many })

        app.use(createOrigam({ themes: origamTheme, ssr: true }))
        app.mount(container)

        expect(document.head.querySelectorAll('style[id^="origam-style-"]')).toHaveLength(1)
        expect(document.getElementById(SHARED_STYLE_TAG_ID)).not.toBe(server)
        expect(sharedRules()).toHaveLength(3)

        app.unmount()

        expect(sharedRules()).toEqual([])
    })

    it('a client-only mount writes into the one shared tag', async () => {
        const app = createApp({ render: tree })
        const container = document.createElement('div')

        document.body.appendChild(container)
        app.use(createOrigam({ themes: origamTheme, ssr: true }))
        app.mount(container)

        const tags = document.head.querySelectorAll('style[id^="origam-style-"]')

        expect(tags).toHaveLength(1)
        expect(tags[0].id).toBe(SHARED_STYLE_TAG_ID)
        expect(sharedRules()).toHaveLength(1)
        expect(sharedRules()[0]).toMatch(/^#origam-btn-/)

        app.unmount()
    })

    it('two apps in one document: the 2nd never rewrites nor removes the 1st rule', () => {
        const mountOne = (color: string) => {
            const app = createApp({ render: () => h(OrigamBtn, { bgColor: color }, () => 'x') })
            const container = document.createElement('div')

            document.body.appendChild(container)
            app.use(createOrigam({ themes: origamTheme }))
            app.mount(container)

            return app
        }

        const a = mountOne('primary')
        const b = mountOne('danger')

        expect(document.head.querySelectorAll('style[id^="origam-style-"]')).toHaveLength(1)
        expect(sharedRules()).toHaveLength(2)
        expect(sharedRules()[0]).not.toBe(sharedRules()[1])

        const bRule = sharedRules()[1]

        a.unmount()
        expect(sharedRules()).toEqual([bRule])

        expect(() => b.unmount()).not.toThrow()
        expect(sharedRules()).toEqual([])
    })

    it('unmounting after the head was wiped does not throw', () => {
        const app = createApp({ render: tree })
        const container = document.createElement('div')

        document.body.appendChild(container)
        app.use(createOrigam({ themes: origamTheme }))
        app.mount(container)

        document.head.innerHTML = ''

        expect(() => app.unmount()).not.toThrow()
    })
})

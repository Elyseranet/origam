// @vitest-environment node
/**
 * #1941 — an avatar (alone or inside a chip) sits inside `<p>`: its whole subtree
 * must be phrasing content, otherwise the HTML parser closes the paragraph and Vue
 * reports a hydration children mismatch.
 */
import { renderToString } from '@vue/server-renderer'
import { createSSRApp, h } from 'vue'
import type { Component } from 'vue'
import { describe, expect, it } from 'vitest'

import { OrigamAvatar, OrigamChip } from '@origam/components'
import { createOrigam } from '@origam/origam'
import { origamTheme } from '@origam/themes'

async function render (component: Component, props: Record<string, unknown>) {
    const app = createSSRApp({
        render: () => h('p', ['before ', h(component, props, component === OrigamChip ? { default: () => 'x' } : undefined), ' after'])
    })

    app.use(createOrigam({ themes: origamTheme, ssr: true }))

    return renderToString(app)
}

describe('OrigamAvatar server HTML (#1941)', () => {
    it.each([
        ['chip prepend image', OrigamChip, { prependAvatar: '/a.png' }],
        ['chip append image', OrigamChip, { appendAvatar: '/a.png' }],
        ['avatar image', OrigamAvatar, { image: '/a.png' }],
        ['avatar icon', OrigamAvatar, { icon: 'mdi:mdi-account' }],
        ['avatar text', OrigamAvatar, { text: 'AP' }]
    ])('emits no <div> (%s)', async (_n, component, props) => {
        const html = await render(component as Component, props)

        expect(html).not.toMatch(/<div\b/)
        expect(html).toContain('origam-avatar')
    })
})

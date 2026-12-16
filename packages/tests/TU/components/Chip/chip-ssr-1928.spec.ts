// @vitest-environment node
/**
 * #1928 — a chip sits inside `<p>`: its whole subtree must be phrasing
 * content, otherwise the HTML parser closes the paragraph and Vue reports a
 * hydration children mismatch.
 */
import { renderToString } from '@vue/server-renderer'
import { createSSRApp, h } from 'vue'
import { describe, expect, it } from 'vitest'

import { OrigamChip } from '@origam/components'
import { createOrigam } from '@origam/origam'
import { origamTheme } from '@origam/themes'

async function render (props: Record<string, unknown>) {
    const app = createSSRApp({
        render: () => h('p', ['before ', h(OrigamChip, props, { default: () => 'x' }), ' after'])
    })

    app.use(createOrigam({ themes: origamTheme, ssr: true }))

    return renderToString(app)
}

describe('OrigamChip server HTML (#1928)', () => {
    it.each([
        ['plain', {}],
        ['icons + close', { prependIcon: 'mdi:mdi-check', appendIcon: 'mdi:mdi-check', closable: true }],
        ['link', { href: '/x' }]
    ])('emits no <div> (%s)', async (_n, props) => {
        const html = await render(props)

        expect(html).not.toMatch(/<div\b/)
    })
})

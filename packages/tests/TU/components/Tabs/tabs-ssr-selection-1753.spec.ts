// @vitest-environment node
/**
 * #1753 — a mandatory Tabs with no v-model had no selected tab in the served HTML: the
 * first item was only picked in onMounted (never run on the server), so the active tab
 * and its underline indicator appeared after hydration.
 */
import { renderToString } from '@vue/server-renderer'
import { createSSRApp, h } from 'vue'
import { describe, expect, it } from 'vitest'

import { OrigamTab, OrigamTabs } from '@origam/components'
import { createOrigam } from '@origam/origam'
import { origamTheme } from '@origam/themes'

async function render (props: Record<string, unknown> = {}) {
    const app = createSSRApp({
        render: () => h(OrigamTabs, props, () => [
            h(OrigamTab, { value: 'a' }, () => 'A'),
            h(OrigamTab, { value: 'b' }, () => 'B')
        ])
    })
    app.use(createOrigam({ themes: origamTheme, ssr: true }))
    return renderToString(app)
}

describe('OrigamTabs SSR selection (#1753)', () => {
    it('marks the first tab active in the served HTML', async () => {
        const html = await render({ variant: 'underline' })
        expect(html.match(/origam-tab--active/g)?.length).toBe(1)
        expect(html).toMatch(/aria-selected="true"/)
    })

    it('honours an explicit modelValue', async () => {
        const html = await render({ modelValue: 'b' })
        expect(html).toMatch(/aria-selected="true"[^>]*>[\s\S]*?B/)
    })
})

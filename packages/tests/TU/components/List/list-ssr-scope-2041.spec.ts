// @vitest-environment node
// #2041 — the consumer's scoped-style attribute must reach the list element in SSR.

import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'

import OrigamList from '@origam/components/List/OrigamList.vue'
import { createOrigam } from '@origam/origam'

describe('OrigamList — scoped styles of the page in SSR (#2041)', () => {
    it('keeps the `data-v-…` of the page on the list element', async () => {
        const Page = { __scopeId: 'data-v-page', render: () => h('div', [h(OrigamList, { tag: 'ul', class: 'calep' }, { default: () => 'x' })]) }
        const html = await renderToString(createSSRApp(Page).use(createOrigam({ ssr: true } as never)))

        expect(html.match(/<ul[^>]*>/)?.[0]).toMatch(/calep.*data-v-page/)
    })
})

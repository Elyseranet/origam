// #1893 — the `items` renderer (OrigamListChildren: items, groups, subheaders) is loaded
// lazily so a slot-only list does not ship it. Pins the three consequences:
// slot lists render synchronously, `items` lists render one tick later, and the SSR
// output carries the items and hydrates without a mismatch warning.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { renderToString } from '@vue/server-renderer'
import OrigamList from '@origam/components/List/OrigamList.vue'
import { createOrigam } from '@origam/origam'

const ITEMS = [ { title: 'A', value: 1 }, { title: 'B', value: 2 } ]

afterEach(() => vi.restoreAllMocks())

describe('OrigamList — lazy items renderer (#1893)', () => {
    it('does not import the items renderer statically', () => {
        const src = readFileSync(resolve(__dirname, '../../../../ds/src/components/List/OrigamList.vue'), 'utf8')
        expect(src).not.toMatch(/^\s*import\s+\w+\s+from\s+'\.\/OrigamListChildren\.vue'/m)
        expect(src).toMatch(/import\('\.\/OrigamListChildren\.vue'\)/)
    })

    it('a slot list renders its children synchronously', () => {
        const wrapper = mount(OrigamList, {
            props: { tag: 'ul' } as never,
            slots: { default: () => [ h('li', 'a'), h('li', 'b') ] },
            global: { plugins: [ createOrigam() ] }
        })
        expect(wrapper.findAll('li')).toHaveLength(2)
    })

    it('an `items` list renders its rows one tick after mount', async () => {
        const wrapper = mount(OrigamList, { props: { items: ITEMS } as never, global: { plugins: [ createOrigam() ] } })
        expect(wrapper.findAll('.origam-list-item')).toHaveLength(0)
        await flushPromises()
        expect(wrapper.findAll('.origam-list-item')).toHaveLength(2)
    })

    it('SSR renders the items, and the client hydrates them without a mismatch', async () => {
        const make = () => createSSRApp({ render: () => h(OrigamList, { items: ITEMS } as never) }).use(createOrigam())
        const html = await renderToString(make())
        expect(html.match(/origam-list-item(?![\w-])/g)?.length).toBeGreaterThanOrEqual(2)

        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
        const root = document.createElement('div')
        root.innerHTML = html
        document.body.appendChild(root)
        make().mount(root)
        await flushPromises()
        // No `Hydration ... mismatch`. Vue also logs a dev-only "Skipping lazy hydration" notice: the
        // list re-renders on mount (tabindex sync) before the async chunk resolves, so the wrapper is
        // patched instead of hydrated. The DOM below is still right, no duplicated rows.
        expect(warn.mock.calls.filter(([ m ]) => /mismatch/i.test(String(m)))).toEqual([])
        expect(root.querySelectorAll('.origam-list-item')).toHaveLength(2)
        root.remove()
    })
})

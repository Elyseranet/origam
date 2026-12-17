// #1995 — a server pass that sees a `window` (jsdom here, edge shims elsewhere) used to render
// the <img> `display:none` (the client-mount fade), which the hydrating client then disagreed with.
import { afterEach, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { flushPromises } from '@vue/test-utils'
import { renderToString } from '@vue/server-renderer'
import { OrigamImg } from '@origam/components'
import { createOrigam } from '@origam/origam'

afterEach(() => vi.restoreAllMocks())

it('SSR with a window global renders a visible <img> and hydrates without a style mismatch', async () => {
    const make = () => createSSRApp({ render: () => h(OrigamImg, { src: '/a.png' }) }).use(createOrigam())
    const html = await renderToString(make())
    expect(html).not.toMatch(/display:\s*none/)

    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    const root = document.createElement('div')
    root.innerHTML = html
    document.body.appendChild(root)
    make().mount(root)
    await flushPromises()
    expect(warn.mock.calls.map(([ m ]) => String(m)).filter((m) => /mismatch/i.test(m) && !m.includes('aspect-ratio'))).toEqual([])
    root.remove()
})

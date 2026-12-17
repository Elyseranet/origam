// #1996 — hydrating the SSR HTML raises no mismatch, and the copy button appears once mounted.
import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'

import OrigamCode from '@origam/components/Code/OrigamCode.vue'
import { createOrigam } from '@origam/origam'

Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
        matches: false, media: query, onchange: null,
        addListener: vi.fn(), removeListener: vi.fn(),
        addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn()
    }))
})

const make = () => {
    const app = createSSRApp({ render: () => h(OrigamCode, { code: 'MLP1-abc<x>', lang: 'plaintext' }) })
    app.use(createOrigam())
    return app
}

describe('OrigamCode — hydration (#1996)', () => {
    it('hydrates without mismatch, then shows the copy button', async () => {
        const html = await renderToString(make())
        expect(html).not.toContain('origam-code-copy')
        const el = document.createElement('div')
        el.innerHTML = html
        document.body.appendChild(el)
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
        make().mount(el)
        await nextTick(); await nextTick()
        expect(warn.mock.calls.filter(c => String(c[0]).includes('mismatch'))).toEqual([])
        expect(el.querySelector('[data-cy="origam-code-copy"]')).not.toBeNull()
        expect(el.querySelector('.origam-code__code')!.textContent).toContain('MLP1-abc<x>')
    })
})

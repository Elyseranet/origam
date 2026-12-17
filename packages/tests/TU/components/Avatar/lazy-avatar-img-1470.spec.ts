// #1470 — OrigamAvatar and OrigamImg are optional branches (prepend/append avatar, image source):
// they load on demand so Btn / Radio / Chip... do not ship them when unused. Pins the static
// guarantee, the one-tick render, the SSR output and the hydration.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { renderToString } from '@vue/server-renderer'
import OrigamBtn from '@origam/components/Btn/OrigamBtn.vue'
import OrigamAvatar from '@origam/components/Avatar/OrigamAvatar.vue'
import OrigamRadio from '@origam/components/Radio/OrigamRadio.vue'
import { createOrigam } from '@origam/origam'

const src = (rel: string) => readFileSync(resolve(__dirname, '../../../../ds/src/components', rel), 'utf8')
const IMG = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='

afterEach(() => vi.restoreAllMocks())

describe('lazy Avatar / Img (#1470)', () => {
    it.each([ 'Btn/OrigamBtn.vue', 'Input/OrigamInput.vue', 'Chip/OrigamChip.vue', 'Field/OrigamField.vue', 'Alert/OrigamAlert.vue' ])(
        '%s does not import OrigamAvatar statically', (f) => {
            expect(src(f)).not.toMatch(/^\s*import\s+OrigamAvatar\s+from/m)
            expect(src(f)).toMatch(/import\('\.\.\/Avatar\/OrigamAvatar\.vue'\)/)
        })

    it('OrigamAvatar does not import OrigamImg statically', () => {
        expect(src('Avatar/OrigamAvatar.vue')).not.toMatch(/^\s*import\s+OrigamImg\s+from/m)
    })

    it('a Btn without avatar renders synchronously', () => {
        const w = mount(OrigamBtn, { slots: { default: () => 'ok' }, global: { plugins: [ createOrigam() ] } })
        expect(w.text()).toBe('ok')
    })

    it('a loading Btn shows its spinner immediately (Progress stays static)', () => {
        const w = mount(OrigamBtn, { props: { loading: true } as never, global: { plugins: [ createOrigam() ] } })
        expect(w.find('.origam-progress').exists()).toBe(true)
    })

    it('a Btn prepend-avatar renders the avatar one tick after mount', async () => {
        const w = mount(OrigamBtn, { props: { prependAvatar: IMG } as never, global: { plugins: [ createOrigam() ] } })
        expect(w.find('.origam-avatar').exists()).toBe(false)
        await flushPromises()
        expect(w.find('.origam-avatar').exists()).toBe(true)
        expect(w.find('.origam-avatar img').attributes('src')).toBe(IMG)
    })

    it('a Radio with an avatar renders it after the flush', async () => {
        const w = mount(OrigamRadio, { props: { value: 1, prependAvatar: IMG } as never, global: { plugins: [ createOrigam() ] } })
        await flushPromises()
        expect(w.find('.origam-avatar').exists()).toBe(true)
    })

    it('an Avatar with an image renders its img after the flush; a text Avatar is synchronous', async () => {
        const text = mount(OrigamAvatar, { props: { text: 'AB' } as never, global: { plugins: [ createOrigam() ] } })
        expect(text.text()).toBe('AB')
        const w = mount(OrigamAvatar, { props: { image: IMG } as never, global: { plugins: [ createOrigam() ] } })
        await flushPromises()
        expect(w.find('img').attributes('src')).toBe(IMG)
    })

    it('SSR renders the avatar, and the client hydrates it without a mismatch', async () => {
        const make = () => createSSRApp({ render: () => h(OrigamBtn, { prependAvatar: IMG } as never) }).use(createOrigam())
        const html = await renderToString(make())
        expect(html).toMatch(/origam-avatar(?![\w-])/)
        expect(html).toContain('<img')

        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
        const root = document.createElement('div')
        root.innerHTML = html
        document.body.appendChild(root)
        make().mount(root)
        await flushPromises()
        // Pre-existing on the parent commit, unrelated to laziness: OrigamImg's <img> is SSR'd `display:none`
        // (style mismatch). Anything else, e.g. a node/children mismatch, is ours.
        expect(warn.mock.calls.filter(([ m ]) => /mismatch/i.test(String(m)) && !/style mismatch/i.test(String(m)))).toEqual([])
        expect(root.querySelectorAll('.origam-avatar')).toHaveLength(1)
        root.remove()
    })
})

// #1848 — the active segment of an OrigamBtnToggle keeps what the theme gives
// its buttons. 2.50.1 swapped the group's template-ref `filterProps` for
// `filterPropsOf`, which relays the toggle's props on the FIRST render.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'

import OrigamBtnToggle from '@origam/components/Btn/OrigamBtnToggle.vue'
import OrigamBtn from '@origam/components/Btn/OrigamBtn.vue'
import { createOrigam } from '@origam/origam'
import type { IOrigamTheme } from '@origam/interfaces'

Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
        matches: false, media: query, onchange: null,
        addListener: vi.fn(), removeListener: vi.fn(),
        addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn()
    }))
})

afterEach(() => {
    document.querySelectorAll('style[data-origam-theme]').forEach(el => el.remove())
})

const themed = { name: 'toggle-themed', components: { 'origam-btn': { bgColor: 'primary' } } } as unknown as IOrigamTheme

const mountToggle = async (props: Record<string, unknown>) => {
    const wrapper = mount(OrigamBtnToggle, {
        props: { modelValue: 1, mandatory: true, ...props } as never,
        slots: { default: () => [h(OrigamBtn, { value: 1, text: 'One' }), h(OrigamBtn, { value: 2, text: 'Two' })] },
        global: { plugins: [createOrigam({ themes: [themed] })] },
        attachTo: document.body
    })
    await nextTick()
    await nextTick()
    return wrapper
}

describe('OrigamBtnToggle — active segment keeps the themed props (#1848)', () => {
    for (const props of [{}, { color: 'primary' }]) {
        it(`active btn resolves the theme bgColor and active state ${JSON.stringify(props)}`, async () => {
            const wrapper = await mountToggle(props)
            const [first, second] = wrapper.findAll('.origam-btn')
            expect(first.classes()).toContain('origam-btn--active')
            // rule 4 of CLAUDE.md: the active state paints through the per-instance
            // rule (`useColorEffect`), never a utility class
            const rules = Array.from(document.querySelectorAll('style')).map(s => s.textContent ?? '').join('\n')
            expect(rules).toMatch(/#origam-btn-v-\d+ \{background-color: var\(--origam-color__action--primary---bgActive/)
            wrapper.unmount()
        })
    }
})

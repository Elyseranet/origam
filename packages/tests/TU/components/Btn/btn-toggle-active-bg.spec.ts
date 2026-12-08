// #1848 — the selected segment of an OrigamBtnToggle must keep its active surface.
// Cause: since #1239 the toggle relays ALL its declared props to the group through
// `filterPropsOf` on the first render; the group's `usePassedProps` then reports
// the toggle's defaults / Vue's boolean `false` coercion (`hover`, `active`,
// `density`) as consumer-passed and pushes them to every child btn as defaults.

import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent } from 'vue'

import OrigamBtnToggle from '@origam/components/Btn/OrigamBtnToggle.vue'
import OrigamBtn from '@origam/components/Btn/OrigamBtn.vue'
import { createOrigam } from '@origam/origam'

Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
        matches: false, media: query, onchange: null,
        addListener: vi.fn(), removeListener: vi.fn(), addEventListener: vi.fn(),
        removeEventListener: vi.fn(), dispatchEvent: vi.fn()
    }))
})

const themed = (toggleAttrs = '') => mount(defineComponent({
    components: { OrigamBtnToggle, OrigamBtn },
    template: `<origam-btn-toggle model-value="a" mandatory ${toggleAttrs}>
        <origam-btn value="a" text="A" variant="brand"/>
        <origam-btn value="b" text="B" variant="brand"/>
    </origam-btn-toggle>`
}), {
    global: { plugins: [createOrigam({ themes: [{ name: 'x', mode: 'light', vars: {}, variants: { 'origam-btn': { brand: { bgColor: 'primary' } } } } as never] })] },
    attachTo: document.body
})

const activeRule = (w: ReturnType<typeof themed>) => {
    const id = w.findAll('button.origam-btn')[0].attributes('id')
    const css = [...document.querySelectorAll('style')].map(s => s.textContent).join('\n')
    return css.split('}').filter(r => r.includes(`#${id} {`)).join('}')
}

describe('OrigamBtnToggle — active segment surface (#1848)', () => {
    it('keeps the active background of a variant-preset button', () => {
        expect(activeRule(themed())).toMatch(/background-color:\s*var\(--origam-color__action--primary---bgActive/)
    })

    it('does not push the toggle defaults (active/hover/density) down to its buttons', () => {
        const props = themed().findAllComponents(OrigamBtn)[0].props() as Record<string, unknown>
        expect(props.active).toBeUndefined()
    })

    it('still forwards a hover/density the consumer wrote', () => {
        const props = themed('density="compact"').findAllComponents(OrigamBtn)[0].props() as Record<string, unknown>
        expect(props.density).toBe('compact')
    })
})

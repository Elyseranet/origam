// #1854 — a theme set on `origam-selection-control` reaches the controls
// rendered by OrigamRadioGroup / OrigamCheckboxGroup. The groups relayed every
// prop they declare (Vue's `false` / withDefaults `'default'` included) to
// OrigamSelectionControlGroup, which counted them as passed and forced them
// onto its controls, over the theme.
import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createOrigam } from '@origam/origam'
import type { IOrigamTheme } from '@origam/interfaces'

import OrigamRadioGroup from '@origam/components/Radio/OrigamRadioGroup.vue'
import OrigamCheckboxGroup from '@origam/components/Checkbox/OrigamCheckboxGroup.vue'

afterEach(() => {
    document.querySelectorAll('style[data-origam-theme]').forEach(el => el.remove())
})

const THEME: IOrigamTheme = {
    name: 'sc-group-theme',
    mode: 'light',
    components: { 'origam-selection-control': { density: 'comfortable', ripple: true } },
    vars: {}
} as IOrigamTheme

const ITEMS = [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }]

const mountGroup = async (component: typeof OrigamRadioGroup | typeof OrigamCheckboxGroup, props: Record<string, unknown> = {}) => {
    const origam = createOrigam({ themes: [THEME] })
    origam._defaultsRef.value = origam._activeDefaultsFor('sc-group-theme', 'light')
    const wrapper = mount(component as never, {
        attachTo: document.body,
        global: { plugins: [origam] },
        props: { items: ITEMS, ...props }
    })
    await nextTick()
    await nextTick()
    return wrapper
}

describe.each([
    ['OrigamRadioGroup', OrigamRadioGroup],
    ['OrigamCheckboxGroup', OrigamCheckboxGroup]
])('%s — theme.components["origam-selection-control"] (#1854)', (_name, component) => {
    it('themed density reaches every control', async () => {
        const wrapper = await mountGroup(component)
        const controls = wrapper.findAll('.origam-selection-control')
        expect(controls.length).toBe(2)
        for (const control of controls) expect(control.classes()).toContain('origam-selection-control--density-comfortable')
        wrapper.unmount()
    })

    it('a density written on the group still wins over the theme', async () => {
        const wrapper = await mountGroup(component, { density: 'compact' })
        for (const control of wrapper.findAll('.origam-selection-control')) {
            expect(control.classes()).toContain('origam-selection-control--density-compact')
        }
        wrapper.unmount()
    })
})

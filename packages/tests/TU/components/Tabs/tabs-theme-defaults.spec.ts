// Regression coverage for #279 — `<OrigamTabs>` (the PARENT, sole owner of
// the `variant` prop) never called `useDefaults()`, so
// `theme.components['origam-tabs']` (e.g. `variant: 'pills'`) was
// completely inert — the resolved `props.variant` always fell straight
// through to `withDefaults()`'s `'default'`, and the `slotDefaults`
// forwarded to descendant `<OrigamTab>` never picked up the theme's pill
// styling either (it reads straight off `props.variant`).

import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { h } from 'vue'
import { createOrigam } from '@origam/origam'
import type { IOrigamTheme } from '@origam/interfaces'

import OrigamTab from '@origam/components/Tabs/OrigamTab.vue'
import OrigamTabs from '@origam/components/Tabs/OrigamTabs.vue'

afterEach(() => {
    document.querySelectorAll('style[data-origam-theme]').forEach(el => el.remove())
})

const THEME: IOrigamTheme = {
    name: 'tabs-defaults-theme',
    mode: 'light',
    components: {
        'origam-tabs': { variant: 'pills', fixed: true }
    },
    vars: {}
}

const mountThemedTabs = (props: Record<string, unknown> = {}, slots: Record<string, () => unknown> = {}) => {
    const origam = createOrigam({ themes: [THEME] })
    origam._defaultsRef.value = origam._activeDefaultsFor('tabs-defaults-theme', 'light')

    return mount(OrigamTabs, {
        attachTo: document.body,
        global: {
            plugins: [origam],
            stubs: { OrigamIcon: { template: '<span/>' } }
        },
        props: { modelValue: 'a', ...props },
        slots
    })
}

describe('OrigamTabs — theme.components["origam-tabs"] resolution (#279)', () => {
    it('applies the theme variant ("pills") to the root class', () => {
        const wrapper = mountThemedTabs()
        expect(wrapper.classes()).toContain('origam-tabs--pills')
        expect(wrapper.classes()).not.toContain('origam-tabs--default')
        wrapper.unmount()
    })

    it('applies the theme fixed:true modifier', () => {
        const wrapper = mountThemedTabs()
        expect(wrapper.classes()).toContain('origam-tabs--fixed')
        wrapper.unmount()
    })

    it('mounts the tab indicator from the RESOLVED variant: theme pills has none, underline has one', () => {
        const slots = { default: () => h(OrigamTab, { value: 'a', text: 'A' }) }

        const pills = mountThemedTabs({}, slots)
        expect(pills.findAll('.origam-tab')).toHaveLength(1)
        expect(pills.findAll('.origam-tab__indicator')).toHaveLength(0)
        pills.unmount()

        const underline = mountThemedTabs({ variant: 'underline' }, slots)
        expect(underline.findAll('.origam-tab__indicator')).toHaveLength(1)
        underline.unmount()
    })

    it('an explicit variant prop on the consumer still wins over the theme default', () => {
        const wrapper = mountThemedTabs({ variant: 'underline' })
        expect(wrapper.classes()).toContain('origam-tabs--underline')
        expect(wrapper.classes()).not.toContain('origam-tabs--pills')
        wrapper.unmount()
    })
})

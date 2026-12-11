// #1523 — a theme prop on `origam-btn` (e.g. rounded: 'full') must not take over the
// InlineEdit's own action buttons: their shape stays driven by the scoped token.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import { createOrigam } from '@origam/origam'
import OrigamInlineEdit from '@origam/components/InlineEdit/OrigamInlineEdit.vue'
import type { IOrigamTheme } from '@origam/interfaces'

describe('OrigamInlineEdit — action buttons vs a themed origam-btn.rounded (#1523)', () => {
    it('the edit action keeps its own rounded, the theme "full" does not reach it', () => {
        const theme: IOrigamTheme = { name: 'pill', components: { 'origam-btn': { rounded: 'full' } }, vars: {} }
        const origam = createOrigam({ themes: [theme] })
        origam._defaultsRef.value = origam._activeDefaultsFor('pill', undefined)

        const wrapper = mount(OrigamInlineEdit, { props: { modelValue: 'x', showActions: true }, global: { plugins: [origam] } })
        const btn = wrapper.find('.origam-inline-edit__action-btn')
        expect(btn.exists()).toBe(true)
        expect(btn.classes().join(' ')).not.toMatch(/rounded-full/)
        expect(btn.attributes('style') ?? '').not.toMatch(/9999|full/)
    })
})

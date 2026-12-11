// #1905 — fall-through attrs changed AFTER mount must reach their legitimate target
// (native control, or the root for attrs filterInputAttrs routes there). Same harness as #1892.
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick, ref } from 'vue'
import OrigamCheckbox from '@origam/components/Checkbox/OrigamCheckbox.vue'
import OrigamCheckboxGroup from '@origam/components/Checkbox/OrigamCheckboxGroup.vue'
import OrigamRadio from '@origam/components/Radio/OrigamRadio.vue'
import OrigamRadioGroup from '@origam/components/Radio/OrigamRadioGroup.vue'
import OrigamSwitch from '@origam/components/Switch/OrigamSwitch.vue'
import OrigamSelectionControl from '@origam/components/SelectionControl/OrigamSelectionControl.vue'
import OrigamFileField from '@origam/components/FileField/OrigamFileField.vue'
import OrigamOtpInputField from '@origam/components/OtpInputField/OrigamOtpInputField.vue'
import OrigamRatingField from '@origam/components/RatingField/OrigamRatingField.vue'
import { createOrigam } from '@origam/origam'

global.ResizeObserver = vi.fn(class { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn() }) as never
global.IntersectionObserver = vi.fn(class { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn() }) as never

const ARIA = { 'aria-invalid': 'true', 'aria-describedby': 'err' }
const items = ['a', 'b']

// [name, component, props, selector of the target, attrs that must follow]
const cases: Array<[string, unknown, Record<string, unknown>, string, Record<string, string>]> = [
    // Checkbox owns aria-describedby (:aria-describedby="messagesId" overrides it) — only aria-invalid is forwarded
    ['Checkbox', OrigamCheckbox, {}, 'input', { 'aria-invalid': 'true' }],
    ['Radio', OrigamRadio, {}, 'input', ARIA],
    ['Switch', OrigamSwitch, {}, 'input', ARIA],
    ['SelectionControl', OrigamSelectionControl, { type: 'checkbox' }, 'input', ARIA],
    ['FileField', OrigamFileField, {}, 'input[type="file"]', ARIA],
    // OtpInputField: aria attrs land on the digit inputs, not the hidden form-value carrier (#1907)
    ['OtpInputField', OrigamOtpInputField, {}, 'input.origam-otp-input-field__field', ARIA],
    ['CheckboxGroup', OrigamCheckboxGroup, { items }, '[aria-invalid="true"]', { 'aria-invalid': 'true' }],
    ['RadioGroup', OrigamRadioGroup, { items }, '[aria-invalid="true"]', { 'aria-invalid': 'true' }],
    // Rating has no native control: filterInputAttrs only routes class/style/id/data-*/events to its root
    ['RatingField', OrigamRatingField, {}, '[data-probe="b"]', { 'data-probe': 'b' }]
]

describe.each(cases)('%s — attrs follow after mount (#1905)', (_n, component, props, selector, attrs) => {
    it('propagates attrs set after mount', async () => {
        const on = ref(false)
        const wrapper = mount({
            render: () => h(component as never, { ...props, id: 'f', ...(on.value ? attrs : {}) })
        }, { global: { plugins: [createOrigam()] } })
        await nextTick()
        const before = wrapper.findAll(selector).filter(e => Object.keys(attrs).every(k => e.attributes(k)?.includes(attrs[k])))
        expect(before.length).toBe(0)
        on.value = true
        await nextTick()
        const hit = wrapper.findAll(selector).filter(e => Object.keys(attrs).every(k => e.attributes(k)?.includes(attrs[k])))
        expect(hit.length).toBeGreaterThan(0)
        wrapper.unmount()
    })
})

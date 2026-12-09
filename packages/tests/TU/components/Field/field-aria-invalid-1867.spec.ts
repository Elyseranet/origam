// #1867 — a text-family field in error (error / error-messages) must expose
// aria-invalid="true" on its real native control, and nothing when valid.
// Real component tree, no stubs (mirrors password-field-required-aria.spec.ts).

import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import OrigamTextField from '@origam/components/TextField/OrigamTextField.vue'
import OrigamTextareaField from '@origam/components/TextareaField/OrigamTextareaField.vue'
import OrigamPasswordField from '@origam/components/PasswordField/OrigamPasswordField.vue'
import OrigamNumberField from '@origam/components/NumberField/OrigamNumberField.vue'
import OrigamFileField from '@origam/components/FileField/OrigamFileField.vue'
import OrigamOtpInputField from '@origam/components/OtpInputField/OrigamOtpInputField.vue'
import { createOrigam } from '@origam/origam'

global.ResizeObserver = vi.fn(class { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn() }) as never
global.IntersectionObserver = vi.fn(class { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn() }) as never

const cases: Array<[string, unknown, string, Record<string, unknown>]> = [
    ['TextField', OrigamTextField, 'input', {}],
    ['TextareaField', OrigamTextareaField, 'textarea', {}],
    ['PasswordField', OrigamPasswordField, 'input', {}],
    ['NumberField', OrigamNumberField, 'input', {}],
    ['NumberField compact', OrigamNumberField, 'input', { compact: true }],
    ['FileField', OrigamFileField, 'input[type="file"]', {}],
    ['OtpInputField', OrigamOtpInputField, 'input:not([type="hidden"])', {}]
]

async function render(component: unknown, props: Record<string, unknown>) {
    const wrapper = mount(component as never, { props: props as never, global: { plugins: [createOrigam()] } })
    await nextTick()
    return wrapper
}

describe.each(cases)('%s — aria-invalid (#1867)', (_n, component, selector, base) => {
    it.each([
        ['error', { error: true }],
        ['error-messages', { errorMessages: ['Required'] }]
    ])('sets aria-invalid="true" with %s', async (_l, extra) => {
        const wrapper = await render(component, { ...base, ...extra })
        expect(wrapper.find(selector).attributes('aria-invalid')).toBe('true')
        wrapper.unmount()
    })

    it('has no aria-invalid when valid', async () => {
        const wrapper = await render(component, { ...base })
        expect(wrapper.find(selector).attributes('aria-invalid')).toBeUndefined()
        wrapper.unmount()
    })
})

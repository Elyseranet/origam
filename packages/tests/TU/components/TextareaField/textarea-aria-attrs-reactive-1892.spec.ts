// #1892 — aria-invalid / aria-describedby passed as fall-through attrs and changed AFTER mount
// must reach the native control (attrs split must be reactive, not a setup snapshot).
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick, ref } from 'vue'
import OrigamTextField from '@origam/components/TextField/OrigamTextField.vue'
import OrigamTextareaField from '@origam/components/TextareaField/OrigamTextareaField.vue'
import { createOrigam } from '@origam/origam'

global.ResizeObserver = vi.fn(class { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn() }) as never
global.IntersectionObserver = vi.fn(class { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn() }) as never

describe.each([
    ['TextField', OrigamTextField, 'input'],
    ['TextareaField', OrigamTextareaField, 'textarea']
])('%s — attrs follow after mount (#1892)', (_n, component, selector) => {
    it('propagates aria-invalid and aria-describedby set after mount', async () => {
        const failed = ref(false)
        const wrapper = mount({
            render: () => h(component as never, { id: 'msg', 'aria-invalid': failed.value ? 'true' : undefined, 'aria-describedby': failed.value ? 'msg-error' : undefined })
        }, { global: { plugins: [createOrigam()] } })
        await nextTick()
        expect(wrapper.find(selector).attributes('aria-invalid')).toBeUndefined()
        failed.value = true
        await nextTick()
        const el = wrapper.find(selector)
        expect(el.attributes('aria-invalid')).toBe('true')
        expect(el.attributes('aria-describedby')).toContain('msg-error')
        wrapper.unmount()
    })
})

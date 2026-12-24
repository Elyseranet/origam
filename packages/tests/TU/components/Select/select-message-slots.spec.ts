// #2043 — `OrigamSelect` forwards `#message` / `#messages` to its text field, like NumberField does.

import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'

import OrigamSelect from '@origam/components/Select/OrigamSelect.vue'
import { createOrigam } from '@origam/origam'

Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn()
    }))
})

class IntersectionObserverMock {
    observe = vi.fn()
    unobserve = vi.fn()
    disconnect = vi.fn()
    takeRecords = vi.fn(() => [])
}
vi.stubGlobal('IntersectionObserver', IntersectionObserverMock)

const mountSelect = async (slots: Record<string, unknown> = {}) => {
    const wrapper = mount(OrigamSelect, {
        props: { items: ['a', 'b'], errorMessages: ['Required'] } as never,
        slots: slots as never,
        global: { plugins: [createOrigam()] }
    })
    await nextTick()
    await nextTick()
    return wrapper
}

describe('OrigamSelect — #message / #messages slots (#2043)', () => {
    it('renders #message for each message, with the message as slot data', async () => {
        const wrapper = await mountSelect({
            message: ({ message }: { message: string }) => h('strong', { class: 'custom-message' }, `! ${message}`)
        })

        expect(wrapper.findAll('.custom-message').map((el) => el.text())).toEqual(['! Required'])
        wrapper.unmount()
    })

    it('renders #messages in place of the message list', async () => {
        const wrapper = await mountSelect({
            messages: ({ hasMessages, messages }: { hasMessages: boolean, messages: Array<string> }) =>
                h('em', { class: 'custom-messages' }, `${hasMessages}:${messages.join()}`)
        })

        expect(wrapper.find('.custom-messages').text()).toBe('true:Required')
        expect(wrapper.find('.origam-messages').exists()).toBe(false)
        wrapper.unmount()
    })

    it('keeps the default message without a slot', async () => {
        const wrapper = await mountSelect()

        expect(wrapper.find('.origam-messages').text()).toContain('Required')
        wrapper.unmount()
    })
})

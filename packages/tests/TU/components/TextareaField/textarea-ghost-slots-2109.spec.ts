// #2109 — `#field` and `#toolbar-item` were typed but never rendered.
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'

import OrigamTextareaField from '@origam/components/TextareaField/OrigamTextareaField.vue'
import { createOrigam } from '@origam/origam'

const render = (props: Record<string, unknown>, slots: Record<string, any> = {}) =>
    mount(OrigamTextareaField, { props, slots, global: { plugins: [createOrigam()] }, attachTo: document.body })

describe('OrigamTextareaField ghost slots (#2109)', () => {
    document.execCommand = () => true // absent from jsdom

    it('renders #field in place of the built-in field, with the TextField payload', () => {
        let data: Record<string, unknown> = {}
        const wrapper = render({}, { field: (bindings: Record<string, unknown>) => { data = bindings; return h('i', { class: 'mine' }) } })

        expect(wrapper.find('i.mine').exists()).toBe(true)
        expect(wrapper.find('textarea').exists()).toBe(false)
        expect(Object.keys(data).sort()).toEqual(['id', 'isDirty', 'isDisabled', 'isReadonly', 'isValid'])
        wrapper.unmount()
    })

    it('renders #toolbar-item once per command, its onClick emitting `format`', async () => {
        const seen: Record<string, any>[] = []
        const wrapper = render({ mode: 'rich', toolbar: ['bold', 'italic'] }, {
            'toolbar-item': (data: Record<string, any>) => { seen.push(data); return h('i', { class: `mine-${data.command}`, onClick: data.onClick }) }
        })
        await nextTick()

        expect(wrapper.find('i.mine-bold').exists()).toBe(true)
        expect(wrapper.find('i.mine-italic').exists()).toBe(true)
        expect(wrapper.find('[data-cy="origam-rich-toolbar-bold"]').exists()).toBe(false)
        expect(seen[0]).toMatchObject({ command: 'bold', isActive: false })
        expect(seen[0].label).toBeTruthy()
        expect(seen[0].icon).toBeTruthy()

        await wrapper.find('i.mine-italic').trigger('click')
        expect(wrapper.emitted('format')?.[0]?.[0]).toBe('italic')
        wrapper.unmount()
    })

    it('keeps the built-in field and buttons without the slots', async () => {
        const wrapper = render({ mode: 'rich', toolbar: ['bold'] })
        await nextTick()

        expect(wrapper.find('.origam-field').exists()).toBe(true)
        expect(wrapper.find('[data-cy="origam-rich-toolbar-bold"]').exists()).toBe(true)
        expect(wrapper.find('.origam-rich-toolbar__item').exists()).toBe(false)
        wrapper.unmount()
    })
})

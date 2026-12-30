import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { h } from 'vue'
import { OrigamAddMore, OrigamForm } from '@origam/components'
import { createOrigam } from '@origam/origam'

const mountAddMore = (props: Record<string, unknown> = {}) => mount(OrigamAddMore, {
    props: props as never,
    slots: { default: ({ index }: { index: number }) => h('input', { class: `field-${index}` }) },
    global: { plugins: [createOrigam()] }
})

const groups = (wrapper: ReturnType<typeof mountAddMore>) => wrapper.findAll('fieldset')

describe('OrigamAddMore', () => {
    it('uncontrolled: adds and removes entries and emits the new array', async () => {
        const wrapper = mountAddMore()
        await wrapper.find('[data-cy="add-more-add"]').trigger('click')
        await wrapper.find('[data-cy="add-more-add"]').trigger('click')
        expect(groups(wrapper)).toHaveLength(2)
        expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([[{}, {}]])
        await wrapper.find('[data-cy="add-more-remove"]').trigger('click')
        expect(groups(wrapper)).toHaveLength(1)
    })

    it('keeps the node of the entry that follows a removed one, with primitive entries', async () => {
        const wrapper = mountAddMore({ modelValue: ['a', 'a', 'a'], 'onUpdate:modelValue': (v: unknown) => wrapper.setProps({ modelValue: v } as never) })
        const third = groups(wrapper)[2]!.element
        await wrapper.findAll('[data-cy="add-more-remove"]')[1]!.trigger('click')
        await flushPromises()
        expect(groups(wrapper)[1]!.element).toBe(third)
    })

    it('fills up to min, never truncates above max', async () => {
        const filled = mountAddMore({ min: 2, itemFactory: () => 'x' })
        await flushPromises()
        expect(filled.emitted('update:modelValue')).toEqual([[['x', 'x']]])

        const over = mountAddMore({ max: 1, modelValue: [1, 2] })
        expect(groups(over)).toHaveLength(2)
        expect(over.find('[data-cy="add-more-add"]').attributes('disabled')).toBeDefined()
        expect(over.emitted('update:modelValue')).toBeUndefined()
    })

    it('inherits disabled from a surrounding OrigamForm and does not fill to min', async () => {
        const wrapper = mount(OrigamForm, {
            props: { disabled: true },
            slots: { default: () => h(OrigamAddMore, { min: 2, modelValue: [1] }) },
            global: { plugins: [createOrigam()] }
        })
        await flushPromises()
        expect(wrapper.findAll('fieldset')).toHaveLength(1)
        expect(wrapper.find('fieldset').attributes('disabled')).toBeDefined()
        expect(wrapper.find('[data-cy="add-more-add"]').attributes('disabled')).toBeDefined()
    })
})

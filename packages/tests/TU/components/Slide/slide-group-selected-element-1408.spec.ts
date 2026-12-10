// #1408 — the scroll-to-selected of OrigamSlideGroup must target the element of the
// SELECTED group item, not `contentRef.children[indexOfItemInGroup]`: the two orders
// diverge as soon as the slot holds a non-item element (separator, label…).
import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'

import OrigamSlideGroup from '@origam/components/Slide/OrigamSlideGroup.vue'
import { ORIGAM_SLIDE_GROUP_KEY } from '@origam/consts/Slide/slide-group.const'
import { useGroupItem } from '@origam/composables/Commons/groupItem.composable'
import { createOrigam } from '@origam/origam'

const targets = vi.hoisted(() => [] as HTMLElement[])

vi.mock('@origam/utils/Slide/slide-group.util', async (importOriginal) => ({
    ...(await importOriginal<typeof import('@origam/utils/Slide/slide-group.util')>()),
    calculateUpdatedTarget: vi.fn((o: { selectedElement: HTMLElement }) => {
        targets.push(o.selectedElement)

        return 0
    })
}))

const Item = defineComponent({
    props: { value: { type: Number, default: undefined }, disabled: Boolean },
    setup (props) {
        useGroupItem(props as never, ORIGAM_SLIDE_GROUP_KEY)

        return () => h('div', { class: 'it', 'data-v': props.value })
    }
})

beforeEach(() => {
    targets.length = 0
    global.ResizeObserver = vi.fn(class { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn() }) as any
})

describe('OrigamSlideGroup — scroll to the selected item (#1408)', () => {
    it('targets the selected item even when a non-item element precedes the items', async () => {
        const wrapper = mount(OrigamSlideGroup, {
            props: { modelValue: 0 },
            slots: { default: () => [ h('span', { class: 'lead' }), h(Item, { value: 0 }), h(Item, { value: 1 }), h(Item, { value: 2 }) ] },
            attachTo: document.body,
            global: { plugins: [ createOrigam() ] }
        })

        await wrapper.setProps({ modelValue: 1 })
        await new Promise(resolve => requestAnimationFrame(() => resolve(null)))

        expect(targets.length).toBeGreaterThan(0)
        expect(targets.at(-1)!.getAttribute('data-v')).toBe('1')
        wrapper.unmount()
    })
})

// #1171 — without `limit` the DOM of OrigamList must stay byte-identical to the
// pre-`limit` one (no wrapper, same root, same attributes). The snapshot file was
// generated on the PARENT commit, before any change to OrigamList.

import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

import OrigamList from '@origam/components/List/OrigamList.vue'
import { createOrigam } from '@origam/origam'

const ITEMS = [
    { type: 'subheader', title: 'Section' },
    { title: 'One', value: 1, href: '/one' },
    { type: 'divider' },
    { title: 'Two', value: 2 }
]

const CASES: Record<string, Record<string, unknown>> = {
    'items default': { items: ITEMS },
    'items nav slim ul': { items: ITEMS, nav: true, slim: true, tag: 'ul', density: 'compact' },
    'items selectable': { items: ITEMS, selectStrategy: 'single-leaf', selected: [], 'onUpdate:selected': () => {} },
    'items styled': { items: ITEMS, rounded: 'lg', elevation: 2, border: true, color: 'primary', id: 'my-list', class: 'extra', style: 'margin: 1px' },
    'empty': {}
}

const html = async (props: Record<string, unknown>, attrs: Record<string, unknown> = {}) => {
    const wrapper = mount(OrigamList, { props: props as never, attrs, global: { plugins: [createOrigam()] } })
    await flushPromises()
    return wrapper.element.outerHTML.replace(/origam-list-[a-z0-9]{4,}/g, 'origam-list-ID')
}

describe('OrigamList — DOM identity without `limit` (#1171)', () => {
    for (const [name, props] of Object.entries(CASES)) {
        it(name, async () => {
            expect(await html(props, { 'data-cy': 'x', 'aria-label': 'lbl' })).toMatchSnapshot()
        })
    }

    it('default slot', async () => {
        const wrapper = mount(OrigamList, { slots: { default: '<li>a</li><li>b</li>' }, global: { plugins: [createOrigam()] } })
        await flushPromises()
        expect(wrapper.element.outerHTML).toMatchSnapshot()
        expect(wrapper.element.tagName).toBe('DIV')
    })
})

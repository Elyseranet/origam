// #2105 — lines / expandIcon / collapseIcon on <OrigamList> reached no item and no group.
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { mount } from '@vue/test-utils'

import OrigamList from '@origam/components/List/OrigamList.vue'
import OrigamListGroup from '@origam/components/List/OrigamListGroup.vue'
import OrigamListItem from '@origam/components/List/OrigamListItem.vue'
import { LIST_GROUP_CHEVRON_DOWN_ICON } from '@origam/consts/List/list-group.const'
import { createOrigam } from '@origam/origam'

const global = { plugins: [createOrigam()] }
const mountList = (props: Record<string, unknown>, slot: () => unknown) =>
    mount(OrigamList, { props: props as never, slots: { default: slot as never }, global })
const itemClasses = (w: ReturnType<typeof mountList>) => w.findAll('.origam-list-item').map(i => i.classes().filter(c => c.endsWith('-line')))
const row = (props: Record<string, unknown> = {}) => h(OrigamListItem, { title: 't', subtitle: 's', ...props })
const group = (props: Record<string, unknown> = {}) => h(OrigamListGroup, { title: 'g', ...props })

describe('OrigamList relays lines', () => {
    it('to its items', () => {
        expect(itemClasses(mountList({ lines: 'two' }, () => row()))).toEqual([['origam-list-item--two-line']])
    })

    it('not when unset (default render unchanged)', () => {
        expect(itemClasses(mountList({}, () => row()))).toEqual([[]])
    })

    it('an item keeps its own value', () => {
        expect(itemClasses(mountList({ lines: 'two' }, () => row({ lines: 'three' })))).toEqual([['origam-list-item--three-line']])
    })

    it('a nested list keeps its own value', () => {
        const w = mountList({ lines: 'two' }, () => [row(), h(OrigamList, { lines: 'one' }, { default: () => row() })])
        expect(itemClasses(w)).toEqual([['origam-list-item--two-line'], ['origam-list-item--one-line']])
    })
})

describe('OrigamList relays expandIcon / collapseIcon', () => {
    const icon = (w: ReturnType<typeof mountList>) => w.find('.origam-icon').html()

    it('to its groups', async () => {
        const w = mountList({ expandIcon: 'mdi:mdi-star', collapseIcon: 'mdi:mdi-heart' }, () => group())
        expect(icon(w)).toContain('mdi-star')
        await w.find('.origam-list-item').trigger('click')
        expect(icon(w)).toContain('mdi-heart')
    })

    it('a group keeps its own value', () => {
        expect(icon(mountList({ expandIcon: 'mdi:mdi-star' }, () => group({ expandIcon: 'mdi:mdi-plus' })))).toContain('mdi-plus')
    })

    it('default chevron when unset', () => {
        expect(icon(mountList({}, () => group()))).toContain(LIST_GROUP_CHEVRON_DOWN_ICON)
    })
})

describe('OrigamList lines — theme order', () => {
    const themed = (components: Record<string, unknown>, props: Record<string, unknown> = {}) => {
        const origam = createOrigam({ themes: [{ name: 'x', components, vars: {} }] } as never)
        origam._defaultsRef.value = origam._activeDefaultsFor('x', undefined)
        return itemClasses(mount(OrigamList, { props: props as never, slots: { default: () => row() }, global: { plugins: [origam] } }))
    }

    it('a theme value on the item applies when the list sets nothing', () => {
        expect(themed({ 'origam-list-item': { lines: 'three' } })).toEqual([['origam-list-item--three-line']])
    })

    it('the list prop beats the item theme', () => {
        expect(themed({ 'origam-list-item': { lines: 'three' } }, { lines: 'two' })).toEqual([['origam-list-item--two-line']])
    })

    it('a theme value on the list reaches the items', () => {
        expect(themed({ 'origam-list': { lines: 'two' } })).toEqual([['origam-list-item--two-line']])
    })
})

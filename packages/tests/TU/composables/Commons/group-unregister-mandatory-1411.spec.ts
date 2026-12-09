// #1411 — removing the selected item: a `mandatory` group keeps a selection, a plain group does not.
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import type { InjectionKey } from 'vue'

import type { IGroupItemProps, IGroupProps, IGroupProvide } from '@origam/interfaces'
import { useGroup } from '@origam/composables/Commons/group.composable'
import { useGroupItem } from '@origam/composables/Commons/groupItem.composable'

const mountWithRemovableItem = (groupProps: Partial<IGroupProps>) => {
    const key = Symbol('test:group-1411') as InjectionKey<IGroupProvide>
    const showFirst = ref(true)
    let group!: ReturnType<typeof useGroup>
    const ids: Record<string, number> = {}

    const Item = (name: string) => defineComponent({
        setup () {
            ids[name] = useGroupItem({ value: name } as IGroupItemProps, key)!.id

            return () => h('div', name)
        }
    })
    const [ A, B ] = [ Item('a'), Item('b') ]
    const Group = defineComponent({
        setup () {
            group = useGroup(groupProps as IGroupProps, key)

            return () => h('div', [ showFirst.value ? h(A) : null, h(B) ])
        }
    })

    mount(Group)

    return { group: () => group, ids, showFirst }
}

describe('useGroup — unregister the selected item (#1411)', () => {
    it('mandatory: another item becomes selected', async () => {
        const { group, ids, showFirst } = mountWithRemovableItem({ mandatory: true })

        await nextTick()
        group().select(ids.a, true)
        expect(group().selected.value).toEqual([ ids.a ])

        showFirst.value = false
        await nextTick()

        expect(group().selected.value).toEqual([ ids.b ])
    })

    it('not mandatory: the model is not written when the selected item goes away (negative control)', async () => {
        const writes: unknown[] = []
        const { group, ids, showFirst } = mountWithRemovableItem({ 'onUpdate:modelValue': (v: unknown) => writes.push(v) } as never)

        group().select(ids.a, true)
        writes.length = 0
        showFirst.value = false
        await nextTick()

        expect(writes).toEqual([])
    })
})

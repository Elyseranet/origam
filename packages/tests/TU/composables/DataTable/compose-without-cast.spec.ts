// #2027 — createGroupBy / createSort output feeds provideGroupBy / provideSort
// with NO `as unknown as Ref` cast. Runtime half lives here; the type half is
// enforced by `vue-tsc` on OrigamDataTable.vue (vitest does not type-check).

import { defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { createGroupBy, provideGroupBy } from '@origam/composables/DataTable/group.composable'
import { createSort, provideSort } from '@origam/composables/DataTable/sort.composable'
import type { IDataTableSortItem } from '@origam/interfaces'

describe('DataTable composables compose without a cast (#2027)', () => {
    it('passes createGroupBy / createSort output straight to provide*', () => {
        let seen: unknown
        const Host = defineComponent({
            setup () {
                const props = { groupBy: [{ key: 'a' }], sortBy: [{ key: 'b' }] }
                const { groupBy } = createGroupBy(props)
                const { sortBy, multiSort, mustSort } = createSort(props)

                expectTypeOf(groupBy.value).toEqualTypeOf<ReadonlyArray<IDataTableSortItem>>()
                expectTypeOf(multiSort.value).toEqualTypeOf<boolean>()

                provideSort({ sortBy, multiSort, mustSort })
                seen = provideGroupBy({ groupBy, sortBy }).sortByWithGroups
                return () => h('div')
            }
        })
        mount(Host)
        expect((seen as { value: IDataTableSortItem[] }).value.map(i => i.key)).toEqual(['a', 'b'])
    })
})

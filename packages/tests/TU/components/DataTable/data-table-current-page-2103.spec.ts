// #2103 — showCurrentPage was inverted, and <OrigamDataTable> relayed `false` when unset.
import { describe, expect, it } from 'vitest'
import { defineComponent, h, provide, ref, toRef } from 'vue'
import { mount } from '@vue/test-utils'

import OrigamDataTable from '@origam/components/DataTable/OrigamDataTable.vue'
import OrigamDataTableFooter from '@origam/components/DataTable/OrigamDataTableFooter.vue'
import { createPagination, providePagination } from '@origam/composables'
import { createOrigam } from '@origam/origam'

const items = Array.from({ length: 40 }, (_, i) => ({ name: `n${i}` }))
const global = { plugins: [createOrigam()] }
const pageNumbers = (html: Element) => [...html.querySelectorAll('.origam-data-table-footer__pagination button')]
    .map(b => b.textContent?.trim()).filter(t => /^\d+$/.test(t ?? ''))

const Host = defineComponent({
    props: { footer: { type: Object, default: () => ({}) } },
    setup (props) {
        const options = createPagination({ page: 1, itemsPerPage: 10, itemsLength: 40 })
        const itemsLength = toRef(ref(40))
        providePagination({ ...options, itemsLength })
        return () => h(OrigamDataTableFooter, props.footer)
    }
})

describe.each([
    ['unset', {}, ['1']],
    ['true', { showCurrentPage: true }, ['1']],
    ['false', { showCurrentPage: false }, []]
])('showCurrentPage %s', (_, props, expected) => {
    it('in <OrigamDataTable>', () => {
        const wrapper = mount(OrigamDataTable, { props: { headers: [{ key: 'name', title: 'Name' }], items, ...props } as never, global })
        expect(pageNumbers(wrapper.element)).toEqual(expected)
    })

    it('in the footer alone', () => {
        const wrapper = mount(Host, { props: { footer: props }, global })
        expect(pageNumbers(wrapper.element)).toEqual(expected)
    })
})

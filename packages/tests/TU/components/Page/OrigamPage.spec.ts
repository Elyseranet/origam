import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'

import { OrigamLayout, OrigamMain, OrigamPage } from '../../../../ds/src/components'

const slots = { header: () => 'H', default: () => 'C', footer: () => 'F' }

describe('OrigamPage', () => {
    it('renders header / main / footer', () => {
        const wrapper = mount(OrigamPage, { slots })

        expect(wrapper.element.tagName).toBe('DIV')
        expect([...wrapper.element.children].map(el => el.tagName)).toEqual(['HEADER', 'MAIN', 'FOOTER'])
    })

    it('omits the header and footer without their slot', () => {
        const wrapper = mount(OrigamPage, { slots: { default: () => 'C' } })

        expect(wrapper.find('header').exists()).toBe(false)
        expect(wrapper.find('footer').exists()).toBe(false)
        expect(wrapper.find('main').text()).toBe('C')
    })

    it.each([
        ['contentTag="div"', { contentTag: 'div' }],
        ['tag="main"', { tag: 'main' }]
    ])('keeps a single main with %s', (_, props) => {
        const wrapper = mount(OrigamPage, { props, slots })

        expect(wrapper.element.parentElement!.querySelectorAll('main').length).toBe(props.tag === 'main' ? 1 : 0)
        expect(wrapper.find('.origam-page__content').element.tagName).toBe('DIV')
    })

    it('keeps a single main under OrigamMain, even with contentTag="main"', () => {
        const wrapper = mount(OrigamLayout, { slots: { default: () => h(OrigamMain, null, () => h(OrigamPage, { contentTag: 'main' }, slots)) } })

        expect(wrapper.element.querySelectorAll('main').length).toBe(1)
        expect(wrapper.find('.origam-page__content').element.tagName).toBe('DIV')
    })

    it('turns a nested OrigamMain into a div', () => {
        const wrapper = mount(OrigamLayout, { slots: { default: () => h(OrigamPage, null, () => h(OrigamMain)) } })

        expect(wrapper.element.querySelectorAll('main').length).toBe(1)
        expect(wrapper.find('.origam-main').element.tagName).toBe('DIV')
    })
})

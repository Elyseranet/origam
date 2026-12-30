import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { OrigamSection } from '../../../../ds/src/components'

describe('OrigamSection', () => {
    it('is a section named by its title', () => {
        const wrapper = mount(OrigamSection, { props: { title: 'Pricing' } })
        const title = wrapper.find('h2')

        expect(wrapper.element.tagName).toBe('SECTION')
        expect(title.text()).toBe('Pricing')
        expect(title.attributes('id')).toBeTruthy()
        expect(wrapper.attributes('aria-labelledby')).toBe(title.attributes('id'))
    })

    it('takes the #title slot and titleTag', () => {
        const wrapper = mount(OrigamSection, { props: { titleTag: 'h3' }, slots: { title: () => 'Slot' } })

        expect(wrapper.find('h3').text()).toBe('Slot')
        expect(wrapper.attributes('aria-labelledby')).toBe(wrapper.find('h3').attributes('id'))
    })

    it('has no name, heading or media column without them', () => {
        const wrapper = mount(OrigamSection)

        expect(wrapper.attributes('aria-labelledby')).toBeUndefined()
        expect(wrapper.find('.origam-section__title').exists()).toBe(false)
        expect(wrapper.find('.origam-section__media').exists()).toBe(false)
    })

    it('gives two titled sections distinct ids', () => {
        const wrapper = mount({
            components: { OrigamSection },
            template: '<div><origam-section title="a"/><origam-section title="b"/></div>'
        })
        const [first, second] = wrapper.findAll('h2').map(title => title.attributes('id'))

        expect(first).not.toBe(second)
    })

    it('emits one class per layout', () => {
        const wrapper = mount(OrigamSection, { props: { layout: 'full-bleed' } })

        expect(wrapper.classes()).toContain('origam-section--layout-full-bleed')
    })
})

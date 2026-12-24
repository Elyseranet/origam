import { createOrigam } from '@origam/origam'
import OrigamBottomNav from '@origam/components/BottomNav/OrigamBottomNav.vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

describe('OrigamBottomNav — themed variant (#277)', () => {
    it('a theme reaches the bottom-nav buttons and only them', () => {
        const origam = createOrigam({
            themes: [{ components: { 'origam-btn': { variant: 'elevated' }, 'origam-bottom-nav': { variant: 'text' } } }]
        })
        const wrapper = mount(OrigamBottomNav as never, {
            props: { items: [{ text: 'Home' }] } as never,
            global: { plugins: [origam] }
        })

        expect(wrapper.find('.origam-btn').classes()).toContain('origam-btn--variant-text')
    })
})

/**
 * #2093 — an OrigamBottomNav showed its current item by colour only.
 * It now announces it through `aria-current="page"`, and only it.
 */
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createMemoryHistory, createRouter, RouterView } from 'vue-router'
import { describe, expect, it } from 'vitest'

import { OrigamBottomNav, OrigamBtn, OrigamBtnToggle } from '@origam/components'
import { createOrigam } from '@origam/origam'

const components = { OrigamBottomNav, OrigamBtn, OrigamBtnToggle }

const render = (template: string) => mount({ components, template }, { global: { plugins: [createOrigam()] } })
const current = (root: ParentNode) => [...root.querySelectorAll('.origam-btn')].map(el => el.getAttribute('aria-current'))

describe('OrigamBottomNav — aria-current (#2093)', () => {
    it('announces the selected item, and only it, even beside a link with `active`', async () => {
        const wrapper = render(`<div><origam-bottom-nav>
            <origam-btn value="a">A</origam-btn><origam-btn value="b">B</origam-btn>
            <origam-btn href="/c" :active="true">C</origam-btn>
        </origam-bottom-nav></div>`)
        await nextTick()
        expect(current(wrapper.element)).toEqual([null, null, null])
        await wrapper.findAll('.origam-btn')[0].trigger('click')
        expect(current(wrapper.element)).toEqual(['page', null, null])
        await wrapper.findAll('.origam-btn')[1].trigger('click')
        expect(current(wrapper.element)).toEqual([null, 'page', null])
    })

    it('covers `items`, and `active` forced on every button announces nothing', async () => {
        const wrapper = render('<div><origam-bottom-nav :active="true" :items="[{ value: \'a\', text: \'A\' }, { value: \'b\', text: \'B\' }]"/></div>')
        await nextTick()
        expect(current(wrapper.element)).toEqual([null, null])
        await wrapper.findAll('button')[1].trigger('click')
        expect(current(wrapper.element)).toEqual([null, 'page'])
    })

    it('follows the router for `to` links', async () => {
        const Nav = { components, template: '<origam-bottom-nav><origam-btn to="/a">A</origam-btn><origam-btn to="/b">B</origam-btn></origam-bottom-nav>' }
        const router = createRouter({
            history: createMemoryHistory(),
            routes: ['/a', '/b'].map(path => ({ path, component: { render: () => null } }))
        })
        await router.push('/b')
        const wrapper = mount({ components: { Nav, RouterView }, template: '<div><Nav/></div>' }, { global: { plugins: [createOrigam(), router] } })
        const settle = async () => { await router.isReady(); await new Promise(resolve => setTimeout(resolve, 20)) }

        await settle()
        expect(current(wrapper.element)).toEqual([null, 'page'])
        await router.push('/a')
        await settle()
        expect(current(wrapper.element)).toEqual(['page', null])
    })

    it('gives way to the attribute of the developer, and leaves toggles alone', async () => {
        const wrapper = render(`<div><origam-bottom-nav>
            <origam-btn value="a" aria-current="step">A</origam-btn>
        </origam-bottom-nav><origam-btn-toggle model-value="b"><origam-btn value="b">B</origam-btn></origam-btn-toggle></div>`)
        await nextTick()
        await wrapper.findAll('button')[0].trigger('click')
        expect(current(wrapper.element)).toEqual(['step', null])
    })
})

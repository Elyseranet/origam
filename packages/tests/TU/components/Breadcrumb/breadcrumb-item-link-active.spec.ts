// #1945 — an explicit `active: false` turns the route-driven active off, absent keeps it. Real router.
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { defineComponent, h } from 'vue'
import OrigamBreadcrumbItem from '@origam/components/Breadcrumb/OrigamBreadcrumbItem.vue'

const Blank = defineComponent({ render: () => h('div') })

async function mountAt (props: Record<string, unknown>) {
    const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/x', component: Blank }] })
    await router.push('/x')
    await router.isReady()

    return mount(OrigamBreadcrumbItem, { props, global: { plugins: [router] } })
}

describe('OrigamBreadcrumbItem link active (#1945)', () => {
    it('no `active` on the current route is active', async () => {
        const wrapper = await mountAt({ to: '/x' })

        expect(wrapper.html()).toContain('aria-current="page"')
    })

    it('`active: false` on the current route is not active', async () => {
        const wrapper = await mountAt({ to: '/x', active: false })

        expect(wrapper.html()).not.toContain('aria-current')
    })
})

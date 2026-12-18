// #1171 — `limit` + `v-model:expanded` + `#show-all` on OrigamList (items path).
// jsdom never resolves `var()` / scoped CSS: only classes, attributes and DOM are asserted here;
// the computed `display` is asserted on the playground bench (e2e-bench/list.spec.ts).

import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

import OrigamList from '@origam/components/List/OrigamList.vue'
import { createOrigam } from '@origam/origam'

const ITEMS = Array.from({ length: 6 }, (_, i) => ({ title: `Row ${ i + 1 }`, value: i + 1 }))

async function mountList (props: Record<string, unknown> = {}, slots: Record<string, unknown> = {}) {
    const wrapper = mount(OrigamList, { props: { items: ITEMS, ...props } as never, slots: slots as never, global: { plugins: [createOrigam()] } })
    await flushPromises()
    await flushPromises()
    return wrapper
}

const collapsed = (w: Awaited<ReturnType<typeof mountList>>) => w.findAll('.origam-list-children__item--collapsed').length

describe('OrigamList — limit (#1171)', () => {
    it('no frame and no toggle without limit, or when limit >= total', async () => {
        for (const props of [{}, { limit: 6 }, { limit: 10 }]) {
            const w = await mountList(props)
            expect(w.find('.origam-list-frame').exists()).toBe(false)
            expect(w.find('[data-cy="origam-list-toggle"]').exists()).toBe(false)
            expect(collapsed(w)).toBe(0)
        }
    })

    it('collapses the rows beyond limit, keeps them in the DOM, toggle is a sibling AFTER the list', async () => {
        const w = await mountList({ limit: 2 })
        expect(w.element.classList.contains('origam-list-frame')).toBe(true)
        expect(w.findAll('.origam-list-item')).toHaveLength(6)
        expect(collapsed(w)).toBe(4)
        const [list, toggle] = Array.from(w.element.children)
        expect(list.getAttribute('role')).toBe('list')
        expect(list.contains(toggle)).toBe(false)
        expect(toggle.getAttribute('data-cy')).toBe('origam-list-toggle')
    })

    it('toggle carries aria-expanded + aria-controls (the list id) and a counted label', async () => {
        const w = await mountList({ limit: 2, id: 'my-list' })
        const btn = w.get('[data-cy="origam-list-toggle"]')
        expect(btn.attributes('aria-expanded')).toBe('false')
        expect(btn.attributes('aria-controls')).toBe('my-list')
        expect(w.get('#my-list').exists()).toBe(true)
        expect(btn.text()).toBe('Show all 6')
    })

    it('uncontrolled: click expands, relabels, and keeps focus on the toggle', async () => {
        const w = await mountList({ limit: 2 }, {})
        const btn = w.get('[data-cy="origam-list-toggle"]')
        await btn.trigger('click')
        await flushPromises()
        expect(collapsed(w)).toBe(0)
        const after = w.get('[data-cy="origam-list-toggle"]')
        expect(after.attributes('aria-expanded')).toBe('true')
        expect(after.text()).toBe('Show fewer')
        expect(after.element).toBe(btn.element)
        await after.trigger('click')
        expect(collapsed(w)).toBe(4)
    })

    it('v-model:expanded: emits update:expanded and follows the prop', async () => {
        const w = await mountList({ limit: 2, expanded: false, 'onUpdate:expanded': (v: boolean) => w.setProps({ expanded: v }) })
        await w.get('[data-cy="origam-list-toggle"]').trigger('click')
        await flushPromises()
        expect(w.emitted('update:expanded')?.[0]).toEqual([true])
        expect(collapsed(w)).toBe(0)
        await w.setProps({ expanded: false })
        expect(collapsed(w)).toBe(4)
    })

    it('#show-all slot receives expanded / toggle / hiddenCount / total / controls', async () => {
        let scope: Record<string, unknown> = {}
        const w = await mountList({ limit: 4, id: 'l' }, {
            'show-all': (s: Record<string, unknown>) => { scope = s; return 'custom' }
        })
        expect(w.text()).toContain('custom')
        expect(w.find('[data-cy="origam-list-toggle"]').exists()).toBe(false)
        expect(scope).toMatchObject({ expanded: false, hiddenCount: 2, total: 6, controls: 'l' })
        ;(scope.toggle as () => void)()
        await flushPromises()
        expect(collapsed(w)).toBe(0)
    })

    it('fallthrough attributes land on the list element, not on the frame', async () => {
        const w = mount(OrigamList, { props: { items: ITEMS, limit: 2 } as never, attrs: { 'data-cy': 'x' }, global: { plugins: [createOrigam()] } })
        await flushPromises()
        expect(w.element.getAttribute('data-cy')).toBeNull()
        expect(w.get('[role="list"]').attributes('data-cy')).toBe('x')
    })
})

describe('OrigamList — columns (#1170)', () => {
    it('emits the grid custom properties and the modifier class, only when set', async () => {
        const w = await mountList({ columns: 'repeat(auto-fill, minmax(12rem, 1fr))', gap: 'xs' })
        expect(w.classes()).toContain('origam-list--columns')
        const style = w.attributes('style') ?? ''
        expect(style).toContain('--origam-list---template-columns: repeat(auto-fill, minmax(12rem, 1fr))')
        expect(style).toContain('--origam-list---gap: var(--origam-grid---gap-xs')
        const plain = await mountList()
        expect(plain.classes()).not.toContain('origam-list--columns')
        const numeric = await mountList({ columns: 3 })
        expect(numeric.attributes('style')).toContain('repeat(3, 1fr)')
    })
})

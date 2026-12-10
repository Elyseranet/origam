// #1725 — one shared IntersectionObserver per options set; decorative OrigamImg has no empty aria-label.
import { mount } from '@vue/test-utils'
import { defineComponent, h, withDirectives } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import OrigamImg from '@origam/components/Img/OrigamImg.vue'
import Intersect from '@origam/directives/Intersect/intersect.directive'
import { createOrigam } from '@origam/origam'

let created: Array<{ cb: IntersectionObserverCallback }> = []

beforeEach(() => {
    created = []
    global.ResizeObserver = vi.fn(class { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn() }) as never
    global.IntersectionObserver = (class {
        constructor (cb: IntersectionObserverCallback) { created.push({ cb }) }
        observe = vi.fn()
        unobserve = vi.fn()
        disconnect = vi.fn()
    }) as never
})

describe('v-intersect shared observer (#1725)', () => {
    it('creates one IntersectionObserver for many elements and routes entries per element', () => {
        const calls: string[] = []
        const Host = defineComponent({
            render: () => h('div', ['a', 'b', 'c'].map(id => withDirectives(h('span', { id }), [[Intersect, { handler: (i: boolean) => calls.push(`${id}:${i}`) }]])))
        })
        const w = mount(Host, { attachTo: document.body })

        expect(created).toHaveLength(1)
        const target = w.element.querySelector('#b')!
        created[0].cb([{ isIntersecting: true, target } as unknown as IntersectionObserverEntry], {} as IntersectionObserver)
        expect(calls).toEqual(['b:true'])
        w.unmount()
    })

    it('decorative OrigamImg emits no aria-label / role, a described one keeps both', () => {
        const mountImg = (alt: string) => mount(OrigamImg, { props: { src: '/a.png', alt }, global: { plugins: [createOrigam()] } })

        const deco = mountImg('').element
        expect(deco.hasAttribute('aria-label')).toBe(false)
        expect(deco.hasAttribute('role')).toBe(false)

        const named = mountImg('Hello').element
        expect(named.getAttribute('aria-label')).toBe('Hello')
        expect(named.getAttribute('role')).toBe('img')
    })

    it('OrigamImg stays loading="lazy" while notifications report isIntersecting=false', async () => {
        const w = mount(OrigamImg, { props: { src: '/a.png', alt: '' }, attachTo: document.body, global: { plugins: [createOrigam()] } })
        const target = w.element
        const notify = (isIntersecting: boolean) => created[0].cb([{ isIntersecting, target } as unknown as IntersectionObserverEntry], {} as IntersectionObserver)

        notify(false)
        notify(false)
        await w.vm.$nextTick()
        expect(w.find('img').attributes('loading')).toBe('lazy')
        w.unmount()
    })
})

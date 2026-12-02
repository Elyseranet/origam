// Unit tests for <OrigamFigure> — structure only (figcaption presence, order,
// slots, props surface). Computed styles are asserted in e2e/figure.spec.ts:
// jsdom never resolves `var()` (see CLAUDE.md, #398).

import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import OrigamFigure from '@origam/components/Figure/OrigamFigure.vue'
import { createOrigam } from '@origam/origam'

Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn()
    }))
})

function mountFigure (props: Record<string, unknown> = {}, slots: Record<string, string> = { default: '<div class="m"></div>' }) {
    return mount(OrigamFigure, {
        props: props as never,
        slots,
        global: { plugins: [createOrigam()] }
    })
}

describe('OrigamFigure', () => {
    it('renders a <figure> root', () => {
        expect(mountFigure().element.tagName).toBe('FIGURE')
    })

    it('renders no figcaption without caption, credit or slot', () => {
        expect(mountFigure().find('figcaption').exists()).toBe(false)
    })

    it('puts the figcaption last by default and first for captionPosition="top"', () => {
        const bottom = mountFigure({ caption: 'c' })
        expect(bottom.element.lastElementChild?.tagName).toBe('FIGCAPTION')
        const top = mountFigure({ caption: 'c', captionPosition: 'top' })
        expect(top.element.firstElementChild?.tagName).toBe('FIGCAPTION')
    })

    it('renders the credit in a <small> inside the figcaption, even alone', () => {
        const w = mountFigure({ credit: 'Photo' })
        expect(w.find('figcaption small.origam-figure__credit').text()).toBe('Photo')
    })

    it('slots override the props', () => {
        const w = mountFigure({ caption: 'prop', credit: 'prop' }, {
            default: '<div class="m"></div>',
            caption: '<b>slot caption</b>',
            credit: '<i>slot credit</i>'
        })
        expect(w.find('figcaption b').text()).toBe('slot caption')
        expect(w.find('figcaption small i').text()).toBe('slot credit')
        expect(w.text()).not.toContain('prop')
    })

    it('a caption slot alone is enough to render the figcaption', () => {
        const w = mountFigure({}, { default: '<div class="m"></div>', caption: 'only slot' })
        expect(w.find('figcaption').text()).toBe('only slot')
    })

    it('declares its own props and the Commons surface, and no `tag`', () => {
        const keys = Object.keys((OrigamFigure as unknown as { props: Record<string, unknown> }).props)
        for (const k of ['caption', 'credit', 'captionPosition', 'width', 'margin', 'padding', 'rounded', 'border', 'elevation', 'color', 'bgColor']) {
            expect(keys).toContain(k)
        }
        expect(keys).not.toContain('tag')
    })
})

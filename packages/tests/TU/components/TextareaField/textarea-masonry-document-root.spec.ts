// #1868 — mounting a field must not rewrite <html data-theme / data-mode>.
// `useTheme()` installs `immediate` watchers that WRITE the document; the two
// components only need to READ the refs (`useThemeState`).

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import OrigamTextareaField from '@origam/components/TextareaField/OrigamTextareaField.vue'
import OrigamMasonry from '@origam/components/Masonry/OrigamMasonry.vue'
import { _resetThemeForTesting } from '@origam/composables/Commons/theme.composable'
import { createOrigam } from '@origam/origam'

global.ResizeObserver = vi.fn(class { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn() }) as never
global.IntersectionObserver = vi.fn(class { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn() }) as never

const html = document.documentElement

describe('#1868 — components leave <html data-theme/data-mode> alone', () => {
    beforeEach(() => {
        localStorage.clear()
        _resetThemeForTesting()
        // @ts-expect-error - jsdom does not implement matchMedia
        window.matchMedia = vi.fn().mockImplementation((query: string) => ({
            matches: true, media: query, addEventListener: () => {}, removeEventListener: () => {},
            dispatchEvent: () => true, onchange: null, addListener: () => {}, removeListener: () => {}
        }))
        html.setAttribute('data-theme', 'brand-x')
        html.setAttribute('data-mode', 'light')
    })
    afterEach(() => {
        html.removeAttribute('data-theme')
        html.removeAttribute('data-mode')
    })

    it.each([
        ['OrigamTextareaField', OrigamTextareaField, {}],
        ['OrigamMasonry', OrigamMasonry, { align: 'center' }]
    ])('%s keeps the host-driven attributes', async (_n, comp, props) => {
        const wrapper = mount(comp as never, { props: props as never, global: { plugins: [createOrigam()] } })
        await nextTick()
        expect(html.getAttribute('data-theme')).toBe('brand-x')
        expect(html.getAttribute('data-mode')).toBe('light')
        wrapper.unmount()
    })
})

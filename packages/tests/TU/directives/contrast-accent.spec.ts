// v-contrast — #1522: a low-contrast text on the sun fill is corrected to the accent ink, not pure black.

import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, h, withDirectives } from 'vue'

import vContrast from '@origam/directives/Contrast/contrast.directive'

describe('v-contrast — accent fill (#1522)', () => {
    afterEach(() => vi.useRealTimers())

    const forced = (className: string) => {
        vi.useFakeTimers()
        const container = document.body.appendChild(document.createElement('div'))
        const app = createApp({
            render: () => withDirectives(h('span', { class: className, style: { color: 'rgb(106, 86, 246)', backgroundColor: 'rgb(255, 197, 41)' } }, 'label'), [[vContrast]])
        })
        app.mount(container)
        vi.runAllTimers()
        const color = (container.querySelector('span') as HTMLElement).style.getPropertyValue('color')
        app.unmount()
        container.remove()
        return color
    }

    it('forces the accent foreground on .origam--bg-accent', () => {
        expect(forced('origam--bg-accent')).toBe('var(--origam-color__action--accent---fg)')
    })

    it('keeps black / white everywhere else', () => {
        expect(forced('')).toBe('rgb(0, 0, 0)')
    })
})

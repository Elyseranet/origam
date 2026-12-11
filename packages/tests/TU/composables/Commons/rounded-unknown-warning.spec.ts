// #1901 — an unknown `rounded` value is dropped: dev-only, once per (component, value) warning.
import { defineComponent, h, reactive } from 'vue'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'

import type { IRoundedProps } from '@origam/interfaces'
import { useRounded } from '@origam/composables/Commons/rounded.composable'

const run = (rounded: unknown) => {
    const props = reactive({ rounded }) as IRoundedProps
    const Host = defineComponent({
        name: 'OrigamRoundedWarnHost',
        setup () {
            const { roundedStyles } = useRounded(props)
            void roundedStyles.value
            return () => h('div')
        }
    })
    mount(Host)
}

afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks() })

describe('useRounded — unknown value warning (#1901)', () => {
    it.each([
        ['rung', 'full'], ['rung 2xl', '2xl'], ['named variant', 'large'], ['shaped', 'shaped'],
        ['px length', '4px'], ['4-value', '4px 0 4px 0'], ['rem', '1rem'], ['var()', 'var(--origam-radius---card)'],
        ['calc()', 'calc(1px + 2px)'], ['unit outside whitelist', '3vw'], ['number', 8], ['true', true],
        ['empty string', ''], ['false', false], ['null', null], ['undefined', undefined]
    ])('does not warn for a valid input: %s', (_label, value) => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
        run(value)
        expect(warn).not.toHaveBeenCalled()
    })

    it('warns once per (component, value), citing the accepted rungs', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
        run('pill'); run('pill')
        expect(warn).toHaveBeenCalledTimes(1)
        expect(warn.mock.calls[0][0]).toContain('rounded="pill"')
        expect(warn.mock.calls[0][0]).toContain('none | xs | sm | md | lg | xl | 2xl | full')
        run('blob')
        expect(warn).toHaveBeenCalledTimes(2)
    })

    it('stays silent in production', () => {
        vi.stubEnv('DEV', false)
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
        run('prod-only-unknown')
        expect(warn).not.toHaveBeenCalled()
    })
})

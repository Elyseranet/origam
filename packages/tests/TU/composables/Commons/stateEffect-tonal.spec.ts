// #1744 — the `tonal` axis of `useStateEffect`.
//
// These assert the DECLARATIONS the composable emits (strings), never a computed
// colour: jsdom does not resolve `var()`. The painted colours and their contrast
// are measured in a real browser by `packages/tests/e2e/tonal-intent.spec.ts`.

import { defineComponent, h } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { useStateEffect } from '@origam/composables/Commons/stateEffect.composable'
import { tonalTokensForIntent } from '@origam/utils/Commons/color.util'

type StateEffectProps = Parameters<typeof useStateEffect>[0]

function mountStateEffect (props: StateEffectProps, statusForcesIntent = true) {
    let api!: ReturnType<typeof useStateEffect>

    mount(defineComponent({
        setup () {
            api = useStateEffect(props, undefined, undefined, undefined, undefined, undefined, undefined, statusForcesIntent)
            return () => h('div')
        }
    }))

    return api
}

describe('tonalTokensForIntent', () => {
    it.each(['primary', 'success', 'warning', 'danger', 'info'] as const)('%s has a tonal triplet of var() expressions', (intent) => {
        const t = tonalTokensForIntent(intent)!
        expect(t.bg).toMatch(/^var\(--origam-color__(action|feedback)--[a-z]+---bgSubtle\)$/)
        expect(t.fg).toMatch(/---fgSubtle\)$/)
        expect(t.border).toMatch(/^var\(--origam-color__(action|feedback)--[a-z]+---(border|fgSubtle)\)$/)
    })

    it.each(['secondary', 'neutral', 'ghost'] as const)('%s has no bgSubtle rung, so no tonal form', (intent) => {
        expect(tonalTokensForIntent(intent)).toBeNull()
    })
})

describe('useStateEffect — tonal', () => {
    it('paints bgSubtle / fgSubtle and emits no utility class', () => {
        const api = mountStateEffect({ tonal: true, bgColor: 'success' })
        expect(api.colorStyles.value).toEqual([
            'background-color: var(--origam-color__feedback--success---bgSubtle)',
            'color: var(--origam-color__feedback--success---fgSubtle)'
        ])
        expect(api.colorClasses.value).toEqual([])
        expect(api.borderColor.value).toBe('var(--origam-color__feedback--success---border)')
    })

    it('without `tonal`, the same bgColor stays the saturated pair', () => {
        const api = mountStateEffect({ bgColor: 'success' })
        expect(api.colorStyles.value[0]).toContain('---bg)')
        expect(api.borderColor.value).toBeUndefined()
    })

    it('takes the intent from `color` when there is no bgColor or status', () => {
        const api = mountStateEffect({ tonal: true, color: 'danger' })
        expect(api.colorStyles.value[0]).toContain('danger---bgSubtle')
    })

    it('an intent `color` pinned by a theme never overrides the tonal text; a custom one does', () => {
        expect(mountStateEffect({ tonal: true, bgColor: 'success', color: 'primary' }).colorStyles.value[1])
            .toBe('color: var(--origam-color__feedback--success---fgSubtle)')
        expect(mountStateEffect({ tonal: true, bgColor: 'success', color: '#112233' }).colorStyles.value[1])
            .toBe('color: #112233')
    })

    it('an explicit borderColor wins over the tonal border', () => {
        const api = mountStateEffect({ tonal: true, bgColor: 'success', borderColor: 'red' })
        expect(api.borderColor.value).toBe('red')
    })

    it('status forces the intent by default, and yields to an explicit bgColor when it does not', () => {
        const forced = mountStateEffect({ tonal: true, status: 'error', bgColor: 'info' } as StateEffectProps)
        expect(forced.colorStyles.value[0]).toContain('danger---bgSubtle')

        const open = mountStateEffect({ tonal: true, status: 'error', bgColor: 'info' } as StateEffectProps, false)
        expect(open.colorStyles.value[0]).toContain('info---bgSubtle')

        const statusOnly = mountStateEffect({ tonal: true, status: 'error' } as StateEffectProps, false)
        expect(statusOnly.colorStyles.value[0]).toContain('danger---bgSubtle')
    })

    it('an intent with no bgSubtle rung keeps its normal surface', () => {
        const api = mountStateEffect({ tonal: true, bgColor: 'secondary' })
        expect(api.colorStyles.value[0]).toContain('action--secondary---bg)')
        expect(api.borderColor.value).toBeUndefined()
    })
})

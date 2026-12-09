// #541 — `useColorEffect` (Audio, Video) and `useStateEffect` (~30 components)
// must resolve colour with ONE algorithm. This spec fails the day the two paths
// diverge again: same inputs, same declarations and utility classes, gradients
// included. It compares STRINGS — jsdom does not resolve `var()`; painted colours
// are measured in a real browser by the bench.

import { computed, defineComponent, h, ref } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { useColorEffect } from '@origam/composables/Commons/colorEffect.composable'
import { useStateEffect } from '@origam/composables/Commons/stateEffect.composable'

type TFx = { color?: unknown, bgColor?: unknown }
type TState = 'rest' | 'hover' | 'active'

function resolve (props: TFx, state: TState) {
    const isHover = ref(state === 'hover')
    const isActive = ref(state === 'active')
    let a!: ReturnType<typeof useColorEffect>
    let b!: ReturnType<typeof useStateEffect>

    mount(defineComponent({
        setup () {
            a = useColorEffect(props as never, isHover, isActive)
            b = useStateEffect(props as never, isHover, isActive, computed(() => undefined) as never)
            return () => h('div')
        }
    }))

    return { a, b }
}

const VALUES = [
    undefined,
    'primary',
    'success',
    'transparent',
    '#ff0080',
    'rgba(0, 0, 0, 0.5)',
    'linear-gradient(135deg, #ff0080, #7928ca)',
    'gradient-sunset',
    { from: 'primary', to: 'success', direction: 135 }
]

describe('colour resolution parity — useColorEffect vs useStateEffect', () => {
    for (const state of ['rest', 'hover', 'active'] as const) {
        for (const color of VALUES) {
            for (const bgColor of VALUES) {
                it(`${state} · color=${JSON.stringify(color)} · bgColor=${JSON.stringify(bgColor)}`, () => {
                    const { a, b } = resolve({ color, bgColor }, state)

                    expect(b.colorStyles.value).toEqual(a.colorStyles.value)
                    expect(b.colorClasses.value).toEqual(a.colorClasses.value)
                })
            }
        }
    }

    it('gradients are carried (not just equal-and-empty)', () => {
        const { b } = resolve({ bgColor: 'linear-gradient(135deg, #ff0080, #7928ca)' }, 'rest')
        expect(b.colorStyles.value.join(';')).toContain('background-image: linear-gradient')
    })
})

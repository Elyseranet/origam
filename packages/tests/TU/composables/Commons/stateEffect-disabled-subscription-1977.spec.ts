// #1977 — colorStyles subscribes to isDisabled on purpose (API symmetry): toggling it re-runs the computed.

import { computed, defineComponent, h, ref } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { useStateEffect } from '@origam/composables/Commons/stateEffect.composable'

describe('useStateEffect — isDisabled subscription', () => {
    it('re-evaluates colorStyles when isDisabled changes', async () => {
        const isDisabled = ref(false)
        let api!: ReturnType<typeof useStateEffect>
        mount(defineComponent({
            setup () {
                api = useStateEffect({ bgColor: 'primary' } as any, computed(() => false), computed(() => false), computed(() => undefined), computed(() => undefined), isDisabled)
                return () => h('div')
            }
        }))
        const before = api.colorStyles.value
        isDisabled.value = true
        expect(api.colorStyles.value).not.toBe(before)
    })
})

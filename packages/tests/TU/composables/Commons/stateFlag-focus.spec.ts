// Unit tests for the `focus` axis of `useStateFlag` (#542 — `useFocus` was folded in).
// Covers: initial state, onFocus/onBlur handlers, classes, reactive
// prop sync (useVModel bridge), component name kebab-casing.

import { defineComponent, h, nextTick, reactive } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import type { IFocusProps } from '@origam/interfaces'
import { useStateFlag } from '@origam/composables/Commons/stateFlag.composable'

// ─── helpers ────────────────────────────────────────────────────────────────

/**
 * `useStateFlag` uses `name` verbatim in the class key `${name}--focused` for the focus axis.
 * Pass an already-kebab-cased name to get predictable class keys.
 */
function mountWithFocus (focused: boolean | undefined, kebabName = 'origam-focus-host') {
    const props = reactive<IFocusProps>({ focused })
    let api!: ReturnType<typeof useStateFlag>

    const Host = defineComponent({
        setup () {
            api = useStateFlag(props, { state: 'focus', source: 'focused', name: kebabName })
            return () => h('div')
        }
    })
    mount(Host)
    return { props, api: () => api }
}

// ─── suite ──────────────────────────────────────────────────────────────────

describe('useStateFlag(focus) — initial state', () => {
    it('isFocused is false (boolean) when prop is undefined', () => {
        // Fixed: useVModel is now called with `false` as the defaultValue.
        // Previously, useVModel without a defaultValue returned `undefined` when
        // props.focused was undefined — causing isFocused.value to be `undefined`
        // (falsy but not strictly false). After the fix, it is guaranteed to be
        // the boolean `false`, which is required for correct ARIA binding and
        // strict equality checks in consumers.
        const { api } = mountWithFocus(undefined)
        expect(api().isOn.value).toBe(false)
    })

    it('isFocused reflects the initial prop value when true', () => {
        const { api } = mountWithFocus(true)
        expect(api().isOn.value).toBe(true)
    })

    it('isFocused reflects the initial prop value when false', () => {
        const { api } = mountWithFocus(false)
        expect(api().isOn.value).toBe(false)
    })
})

describe('useStateFlag(focus) — onFocus / onBlur handlers', () => {
    it('onFocus sets isFocused to true', () => {
        const { api } = mountWithFocus(false)
        api().set()
        expect(api().isOn.value).toBe(true)
    })

    it('onBlur sets isFocused to false', () => {
        const { api } = mountWithFocus(false)
        api().set()
        api().unset()
        expect(api().isOn.value).toBe(false)
    })

    it('multiple onFocus calls keep isFocused true', () => {
        const { api } = mountWithFocus(false)
        api().set()
        api().set()
        expect(api().isOn.value).toBe(true)
    })

    it('onBlur when never focused keeps isFocused false', () => {
        const { api } = mountWithFocus(false)
        api().unset()
        expect(api().isOn.value).toBe(false)
    })
})

describe('useStateFlag(focus) — classes', () => {
    it('no class when isFocused=false', () => {
        const { api } = mountWithFocus(false, 'origam-input')
        expect(api().classes.value).not.toContain('origam-input--focused')
    })

    it('adds <component>--focused class when isFocused=true', () => {
        const { api } = mountWithFocus(false, 'origam-input')
        api().set()
        expect(api().classes.value).toContain('origam-input--focused')
    })

    it('class mirrors the name arg verbatim (kebab-case name expected)', () => {
        const { api } = mountWithFocus(false, 'origam-text-field')
        api().set()
        expect(api().classes.value).toContain('origam-text-field--focused')
    })

    it('class removed after onBlur', () => {
        const { api } = mountWithFocus(false, 'origam-select')
        api().set()
        api().unset()
        expect(api().classes.value).not.toContain('origam-select--focused')
    })

    it('classes is reactive — updates when isFocused changes', () => {
        const { api } = mountWithFocus(false, 'origam-btn')
        const before = api().classes.value.includes('origam-btn--focused')
        api().set()
        const after = api().classes.value.includes('origam-btn--focused')
        expect(before).toBe(false)
        expect(after).toBe(true)
    })
})

describe('useStateFlag(focus) — reactive prop sync (useVModel)', () => {
    it('isFocused updates when prop changes from false to true (via nextTick — useVModel internal watch)', async () => {
        const { props, api } = mountWithFocus(false)
        props.focused = true
        // useVModel's internal watch is async (default flush); wait a tick
        await nextTick()
        expect(api().isOn.value).toBe(true)
    })

    it('isFocused updates when prop changes from true to false (via nextTick)', async () => {
        const { props, api } = mountWithFocus(true)
        props.focused = false
        await nextTick()
        expect(api().isOn.value).toBe(false)
    })
})

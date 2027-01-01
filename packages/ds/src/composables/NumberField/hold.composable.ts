import { type MaybeRefOrGetter, onScopeDispose, toValue } from "vue"

import { NUMBER_FIELD_DEFAULT_HOLD_DELAY, NUMBER_FIELD_DEFAULT_HOLD_REPEAT } from '../../consts/NumberField/number-field.const'

/*********************************************************
 * useHold
 *
 * @description
 * Press-and-hold repetition: one step at once, then repeated steps. `holdRepeat` and `holdDelay` accept
 * a number, a ref or a getter, and are read when a hold starts.
 *
 * @remarks
 * `holdRepeat` / `holdDelay` accept `MaybeRefOrGetter<number>` (a plain
 * number still works) and are read via `toValue()` inside `holdStart` —
 * at the moment a NEW hold sequence begins — rather than once when
 * `useHold()` itself is called. The caller (`OrigamNumberField.vue`)
 * passes `() => props.holdRepeat` / `() => props.holdDelay`, so a prop
 * change reaching the component after mount is honoured by the next
 * press-and-hold, instead of being silently frozen for the component's
 * whole lifetime (#487).
 *
 * @example
 * ```ts
 * import { useHold } from 'origam/composables'
 *
 * // Press and hold: one step immediately, then a step every 80 ms after a 400 ms delay.
 * // holdRepeat and holdDelay accept a number, a ref or a getter.
 * const { holdStart, holdStop } = useHold({ toggleUpDown: (increment) => console.log(increment ? '+1' : '-1') }, 80, 400)
 *
 * // <button @pointerdown="holdStart('up')" @pointerup="holdStop" @pointerleave="holdStop">
 * ```
 *
 * @example Press-and-hold stepper
 * ```vue
 * <script setup lang="ts">
 * import { ref } from 'vue'
 * import { useHold } from 'origam/composables'
 *
 * const count = ref(0)
 *
 * const { holdStart, holdStop } = useHold({
 *   toggleUpDown: (increment) => {
 *     count.value += increment ? 1 : -1
 *   }
 * })
 * </script>
 *
 * <template>
 *   <div>
 *     <button
 *       @mousedown="holdStart('down')"
 *       @mouseup="holdStop"
 *       @mouseleave="holdStop"
 *     >−</button>
 *     <span>{{ count }}</span>
 *     <button
 *       @mousedown="holdStart('up')"
 *       @mouseup="holdStop"
 *       @mouseleave="holdStop"
 *     >+</button>
 *   </div>
 * </template>
 * ```
 ********************************************************/
export function useHold ({toggleUpDown}: {
    toggleUpDown: (increment: boolean) => void
}, holdRepeat: MaybeRefOrGetter<number> = NUMBER_FIELD_DEFAULT_HOLD_REPEAT, holdDelay: MaybeRefOrGetter<number> = NUMBER_FIELD_DEFAULT_HOLD_DELAY) {
    let timeout = -1
    let interval = -1

    onScopeDispose(holdStop)

    function holdStart (value: 'up' | 'down') {
        holdStop()
        tick(value)
        timeout = window.setTimeout(() => {
            interval = window.setInterval(() => tick(value), toValue(holdRepeat))
        }, toValue(holdDelay))
    }

    function holdStop () {
        window.clearTimeout(timeout)
        window.clearInterval(interval)
    }

    function tick (value: 'up' | 'down') {
        toggleUpDown(value === 'up')
    }

    return {holdStart, holdStop}
}

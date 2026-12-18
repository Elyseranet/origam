import type { ISliderFieldProps } from '../../interfaces/SliderField/slider-field.interface'
import type { TSliderFieldNumeric } from '../../types/SliderField/slider-field.type'

import { clamp, getDecimals } from '../../utils/Commons/commons.util'

import { computed } from 'vue'

/*********************************************************
 * useSteps
 *
 * @description
 * Pure-function stepping math used by `<OrigamSliderField>`.
 * Returns reactive min / max / step / decimals refs and a
 * `roundValue` helper that snaps any raw number to the
 * nearest valid step (clamped to [min, max]).
 *
 * The browser owns drag now — `useSlider` (the legacy JS
 * drag pipeline) was deleted with the native `<input
 * type="range">` migration. This file used to be 280 LOC.
 *
 * @example
 * ```ts
 * import { useSteps } from 'origam/composables'
 *
 * // `props` stands for the props of the component being set up (ISliderFieldProps).
 *
 * // With min 0, max 10, step 2.5 : roundValue(3.9) => 5, roundValue(11) => 10.
 * const { min, max, step, roundValue } = useSteps(props)
 * const snapped = roundValue('3.9')
 * ```
 *
 * @example Snap a user-typed value to the step grid
 * ```vue
 * <script setup lang="ts">
 * import { useSteps } from 'origam/composables'
 *
 * const props = defineProps<{
 *   min?: number | string
 *   max?: number | string
 *   step?: number | string
 * }>()
 *
 * const { min, max, decimals, roundValue } = useSteps(props)
 *
 * function onInputChange(raw: string) {
 *   const snapped = roundValue(raw)
 *   console.log(`Snapped ${raw} → ${snapped} (decimals: ${decimals.value})`)
 * }
 * </script>
 * ```
 ********************************************************/
export function useSteps (props: ISliderFieldProps) {
    const min = computed(() => {
        return parseFloat((props.min as TSliderFieldNumeric) ?? 0 as unknown as string)
    })
    const max = computed(() => {
        return parseFloat((props.max as TSliderFieldNumeric) ?? 100 as unknown as string)
    })
    const step = computed(() => {
        const step = (props.step as TSliderFieldNumeric) ?? 0

        return +step > 0 ? parseFloat(step as unknown as string) : 0
    })
    const decimals = computed(() => {
        return Math.max(getDecimals(step.value), getDecimals(min.value))
    })

    const roundValue = (value: string | number) => {
        value = parseFloat(value as unknown as string)

        if (step.value <= 0) return value

        const clamped = clamp(value, min.value, max.value)
        const offset = min.value % step.value
        const newValue = Math.round((clamped - offset) / step.value) * step.value + offset

        return parseFloat(Math.min(newValue, max.value).toFixed(decimals.value))
    }

    return {min, max, step, decimals, roundValue}
}

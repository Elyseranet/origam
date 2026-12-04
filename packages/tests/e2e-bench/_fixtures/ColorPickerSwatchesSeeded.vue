<template>
    <origam-color-picker-swatches
            v-model:color-hsv="colorHsv"
            :swatches="SWATCHES"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * Same seed as the Histoire story (#1727, G3): the HSVA of the #2196F3
     * swatch, computed with the conversion the component uses. It cannot travel
     * in a JSON scene — `RGBtoHSV` returns `a: undefined`, and `JSON.stringify`
     * drops that key, so the component's own `deepEqual(colorHsv, hsva(swatch))`
     * would see one key fewer and never mark the swatch.
     ********************************************************/
    import { ref } from 'vue'

    import { parseColor, RGBtoHSV } from '../../../ds/src/utils/Commons/color.util'

    defineSlots<Record<string, never>>()

    const SWATCHES = [
        ['#F44336', '#E91E63', '#9C27B0'],
        ['#3F51B5', '#2196F3', '#03A9F4'],
        ['#009688', '#4CAF50', '#8BC34A'],
        ['#FFEB3B', '#FF9800', '#FF5722']
    ]

    const colorHsv = ref(RGBtoHSV(parseColor('#2196F3' as never)))

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

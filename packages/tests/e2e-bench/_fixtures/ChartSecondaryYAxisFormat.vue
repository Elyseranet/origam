<template>
    <origam-chart
            type="line"
            :series="FIXTURE_DUAL_AXIS_SERIES"
            :categories="FIXTURE_MONTHS"
            :height="320"
            title="Revenue vs conversion"
            :secondary-y-axis="{ min: 0, max: 100, title: 'Conversion', format: FORMAT_PERCENT }"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `secondaryYAxis.format` is a function and cannot travel in a JSON scene.
     * Same data and formatter as the `Functional - Secondary Y axis` Variant of
     * the Histoire story (axis title « Conversion », max 100).
     ********************************************************/
    defineSlots<Record<string, never>>()

const FIXTURE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const FORMAT_PERCENT = (value: number) => `${value}%`
const FIXTURE_DUAL_AXIS_SERIES = [
    { name: 'Revenue (k€)', data: [12, 18, 22, 19, 25, 32, 28, 33, 30, 36, 39, 42], color: 'primary' },
    { name: 'Conversion (%)', data: [31, 34, 30, 38, 42, 45, 41, 48, 52, 49, 55, 61], color: 'warning', yAxis: 1 }
]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<template>
    <origam-media-scrubber
            :show-hover-tooltip="true"
            :format-hover-tooltip="formatPercent"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `formatHoverTooltip` only takes a function, so a scene cannot set it.
     * Same formatter as the `Design` Variant of the Histoire story.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const formatPercent = (value: number): string => `${Math.round(value)}%`

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

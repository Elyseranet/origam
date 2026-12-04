<template>
    <origam-carousel
            style="max-width: 600px"
            progress
            :cycle="true"
            :interval="3000"
    >
        <origam-carousel-item
                v-for="slide in SLIDES"
                :key="slide.label"
        >
            <div :style="slideStyle(slide.color)">
                {{ slide.label }}
            </div>
        </origam-carousel-item>
        <template #progress="{ percent }">
            <div style="position: absolute; top: 0; left: 0; right: 0; height: 4px; background: rgba(255,255,255,0.3);">
                <div :style="{ width: percent + '%', height: '100%', background: 'white', transition: 'width 0.1s linear' }" />
            </div>
        </template>
    </origam-carousel>
</template>

<script setup lang="ts">
    import { SLIDES, slideStyle } from '../_support/carousel-slides'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Slots - Progress` of `OrigamCarousel.story.vue`: the `#progress`
     * slot receives `{ percent }`, so a scene cannot carry it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

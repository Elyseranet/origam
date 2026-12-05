<template>
    <origam-carousel style="max-width: 600px">
        <origam-carousel-item
                v-for="slide in SLIDES"
                :key="slide.label"
        >
            <div :style="slideStyle(slide.color)">
                {{ slide.label }}
            </div>
        </origam-carousel-item>
        <template #arrows="{ canMoveBack, canMoveForward, prevProps, nextProps }">
            <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: space-between; pointer-events: none; padding: 0 8px;">
                <origam-btn
                        v-bind="prevProps"
                        :disabled="!canMoveBack"
                        color="white"
                        size="small"
                        style="pointer-events: all;"
                >
                    ‹
                </origam-btn>
                <origam-btn
                        v-bind="nextProps"
                        :disabled="!canMoveForward"
                        color="white"
                        size="small"
                        style="pointer-events: all;"
                >
                    ›
                </origam-btn>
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
     * #1727 L5b — `Slots - Arrows` of `OrigamCarousel.story.vue`: the `#arrows`
     * slot receives `{ canMoveBack, canMoveForward, prevProps, nextProps }`, so a
     * scene cannot carry it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

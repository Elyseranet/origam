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
        <template #item="{ props, index }">
            <origam-btn
                    v-bind="props"
                    :text="String(index + 1)"
                    size="x-small"
            />
        </template>
    </origam-carousel>
</template>

<script setup lang="ts">
    import { SLIDES, slideStyle } from '../_support/carousel-slides'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Slots - Item` of `OrigamCarousel.story.vue`: the `#item` slot
     * receives `{ props, index }`, so a scene cannot carry it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<template>
    <origam-carousel
            style="max-width: 600px"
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
        <template #play-pause="{ isPaused, toggle, label }">
            <button
                    :aria-label="label"
                    :aria-pressed="isPaused"
                    style="position: absolute; top: 8px; right: 8px; z-index: 3; padding: 4px 10px; border-radius: 4px; border: 0; cursor: pointer;"
                    type="button"
                    @click="toggle"
            >
                {{ isPaused ? '▶' : '❚❚' }}
            </button>
        </template>
    </origam-carousel>
</template>

<script setup lang="ts">
    import { SLIDES, slideStyle } from '../_support/carousel-slides'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Slots - Play-pause` of `OrigamCarousel.story.vue`: the
     * `#play-pause` slot receives `{ isPaused, toggle, label }`, so a scene cannot
     * carry it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

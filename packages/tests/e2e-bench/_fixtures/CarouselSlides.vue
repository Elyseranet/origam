<template>
    <origam-carousel
            v-bind="$attrs"
            style="max-width: 600px"
    >
        <origam-carousel-item
                v-for="slide in SLIDES"
                :key="slide.label"
        >
            <div :style="slideStyle(slide.color)">
                {{ slide.label }}
            </div>
        </origam-carousel-item>
        <template
                v-if="$slots.additional"
                #additional
        >
            <slot name="additional" />
        </template>
        <template
                v-if="$slots.prev"
                #prev
        >
            <slot name="prev" />
        </template>
        <template
                v-if="$slots.next"
                #next
        >
            <slot name="next" />
        </template>
    </origam-carousel>
</template>

<script setup lang="ts">
    import { SLIDES, slideStyle } from '../_support/carousel-slides'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — the carousel of `OrigamCarousel.story.vue` with its four static
     * slides. The slides are written in the fixture's own template, not as scene
     * children: a scene resolves each child component after the parent has
     * mounted, and the group behind `OrigamCarousel` (`mandatory`) selects the
     * first slide at ITS mount — so with scene children no slide is ever selected
     * and every dot-state assertion reads a carousel that the story never
     * rendered. The scene's props reach the carousel; `additional` / `prev` /
     * `next` slots are forwarded when present.
     ********************************************************/
    defineOptions({ inheritAttrs: false })

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

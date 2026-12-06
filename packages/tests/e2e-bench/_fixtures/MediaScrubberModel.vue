<template>
    <origam-media-scrubber
            v-bind="$attrs"
            v-model="model"
    />
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — the Variants of `OrigamMediaScrubber.story.vue` bind a
     * story-local `v-model`, so the thumb follows the keyboard and the pointer.
     * A scene prop would pin the value (the bench relays `update:modelValue`, so
     * the scrubber would be controlled and never move): the fixture owns the
     * model, seeded once from the scene's `modelValue`; every other prop
     * (`disabled`, `orientation`, `buffered`…) is forwarded and stays reactive.
     ********************************************************/
    defineOptions({ inheritAttrs: false })

    const props = defineProps<{ modelValue?: number }>()

    const model = ref<number | undefined>(props.modelValue)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

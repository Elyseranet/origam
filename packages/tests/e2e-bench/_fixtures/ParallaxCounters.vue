
<template>
    <div>
        <origam-parallax
                v-if="variant === 'enter-leave'"
                :style="HOST_TALL"
                event="scroll"
                @enter="enterCount++"
                @leave="leaveCount++"
        >
            <origam-parallax-layer :speed="0.4">
                <div :style="LAYER_MID">enter: {{ enterCount }} / leave: {{ leaveCount }}</div>
            </origam-parallax-layer>
        </origam-parallax>

        <origam-parallax
                v-else
                :style="HOST_TALL"
                event="scroll"
                @scroll-progress="onScrollProgress"
        >
            <origam-parallax-layer :speed="0.5">
                <div
                        :style="LAYER_MID"
                        data-cy="scroll-progress"
                >progress = {{ scrollProgress.toFixed(3) }}</div>
            </origam-parallax-layer>
        </origam-parallax>
        <div style="height: 80vh" />
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The `Emit — @enter / @leave` and `Events - scroll-progress` Variants of the
     * Histoire `OrigamParallax` story: the handlers increment counters / store the
     * progress the story prints inside the layer, and a handler is a function, which
     * cannot travel in a JSON scene. `variant` picks the Variant. The background
     * image of the story's host is dropped (no network, no effect on the assertions).
     ********************************************************/
    defineProps<{
        variant: 'enter-leave' | 'scroll-progress'
    }>()

    defineSlots<Record<string, never>>()

    const HOST_TALL = 'width: 100%; height: 420px; background-color: #222'
    const LAYER_MID = 'display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; font-weight: 600; font-size: 1.4rem; color: #fff; background-color: rgba(255, 64, 128, 0.5)'

    const enterCount = ref(0)
    const leaveCount = ref(0)
    const scrollProgress = ref(0)

    const onScrollProgress = (value: number) => {
        scrollProgress.value = value
    }

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

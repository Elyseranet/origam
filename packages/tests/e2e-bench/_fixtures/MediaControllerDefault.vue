<template>
    <div class="story-shell">
        <audio
                ref="audioEl"
                src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
                preload="metadata"
                style="display:none"
        />
        <origam-media-controller
                :state="state"
                :methods="methods"
                :playback-rates="[0.5, 0.75, 1, 1.25, 1.5, 2]"
        />
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'
    import { useMediaPlayer } from 'origam/composables'

    /*********************************************************
     * Global
     *
     * @description
     * The controller takes the `state` / `methods` pair of `useMediaPlayer` bound to
     * an `<audio>` element — neither travels in a JSON scene. Same wiring as the
     * `Default` Variant of the Histoire story.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const audioEl = ref<HTMLAudioElement | null>(null)
    const { state, methods } = useMediaPlayer({ mediaRef: audioEl as never })

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

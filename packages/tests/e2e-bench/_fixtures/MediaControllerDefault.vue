<template>
    <div
            class="story-shell"
            data-cy="media-controller-playground-host"
    >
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
                data-cy="media-controller-default-controller"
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
     * #1727 L5b — the `Default` Variant of `OrigamMediaController.story.vue`: the
     * controller takes the `state` / `methods` pair of a `useMediaPlayer` bound to
     * an `<audio>` element, which a scene cannot express.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const audioEl = ref<HTMLAudioElement | null>(null)
    const { state, methods } = useMediaPlayer({ mediaRef: audioEl as never })

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<style scoped>
    .story-shell {
        display: flex;
        flex-direction: column;
        gap: 24px;
        padding: 16px;
        max-width: 720px;
    }
</style>

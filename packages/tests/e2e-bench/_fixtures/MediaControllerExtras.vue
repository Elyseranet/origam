<template>
    <div
            class="story-shell"
            data-cy="media-controller-extras-shell"
    >
        <audio
                ref="audioElExtras"
                src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
                preload="metadata"
                style="display:none"
        />
        <origam-media-controller
                :state="stateExtras"
                :methods="methodsExtras"
                data-cy="media-controller-extras-controller"
        >
            <template #extraControlsRight>
                <origam-btn
                        variant="text"
                        density="compact"
                        icon="mdi:mdi-share"
                        aria-label="Share"
                        data-cy="media-controller-extras-share"
                />
                <origam-btn
                        variant="text"
                        density="compact"
                        icon="mdi:mdi-pin"
                        aria-label="Pin"
                        data-cy="media-controller-extras-pin"
                />
                <origam-btn
                        variant="text"
                        density="compact"
                        icon="mdi:mdi-bookmark"
                        aria-label="Mark"
                        data-cy="media-controller-extras-mark"
                />
            </template>
        </origam-media-controller>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'
    import { useMediaPlayer } from 'origam/composables'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Variant — #extraControlsRight slot` of
     * `OrigamMediaController.story.vue`: the controller takes a `useMediaPlayer`
     * pair, which a scene cannot express.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const audioElExtras = ref<HTMLAudioElement | null>(null)
    const { state: stateExtras, methods: methodsExtras } = useMediaPlayer({ mediaRef: audioElExtras as never })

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

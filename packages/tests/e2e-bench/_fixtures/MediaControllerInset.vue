<template>
    <div
            class="story-shell"
            data-cy="media-controller-inset-variant-shell"
    >
        <audio
                ref="audioElInset"
                src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
                preload="metadata"
                style="display:none"
        />
        <div
                class="story-media-surface"
                data-cy="media-controller-inset-surface"
        >
            <origam-media-controller
                    :state="stateInset"
                    :methods="methodsInset"
                    :inset="true"
                    :visible="true"
                    data-cy="media-controller-inset-on-host"
            />
        </div>
        <div
                class="story-media-surface story-media-surface--offscreen"
                data-cy="media-controller-inset-off-surface"
        >
            <origam-media-controller
                    :state="stateInset"
                    :methods="methodsInset"
                    data-cy="media-controller-inset-off-host"
            />
        </div>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'
    import { useMediaPlayer } from 'origam/composables'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Variant — inset` of `OrigamMediaController.story.vue`: two
     * controllers on one `useMediaPlayer` (`state` / `methods`), which a scene
     * cannot express.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const audioElInset = ref<HTMLAudioElement | null>(null)
    const { state: stateInset, methods: methodsInset } = useMediaPlayer({ mediaRef: audioElInset as never })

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

    .story-media-surface {
        position: relative;
        width: 100%;
        min-height: 80px;
        background: var(--origam-color__surface---default, #1a1a2e);
        border-radius: 8px;
        overflow: hidden;
    }

    .story-media-surface--offscreen {
        background: var(--origam-color__surface---raised, #f5f5f5);
    }
</style>

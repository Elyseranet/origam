<template>
    <div
            class="story-shell"
            data-cy="media-controller-config-extra-shell"
    >
        <audio
                ref="audioElConfigExtra"
                src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
                preload="metadata"
                style="display:none"
        />
        <origam-media-controller
                :state="stateConfigExtra"
                :methods="methodsConfigExtra"
                data-cy="media-controller-config-extra-controller"
        >
            <template #configExtra="{closeMenu}">
                <button
                        type="button"
                        data-cy="media-controller-config-extra-row"
                        @click="closeMenu"
                >
                    Subtitles
                </button>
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
     * #2109 — `#configExtra` rows must show in the settings menu.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const audioElConfigExtra = ref<HTMLAudioElement | null>(null)
    const { state: stateConfigExtra, methods: methodsConfigExtra } = useMediaPlayer({ mediaRef: audioElConfigExtra as never })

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

<template>
    <div
            class="story-shell"
            data-cy="media-controller-playlist-shell"
    >
        <audio
                ref="audioElPlaylist"
                src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
                preload="metadata"
                style="display:none"
        />
        <origam-media-controller
                :state="statePlaylist"
                :methods="methodsPlaylist"
                show-previous
                show-next
                show-shuffle
                show-loop
                :shuffle="playlistShuffle"
                :loop-mode="playlistLoopMode"
                data-cy="media-controller-playlist-controller"
                @update:shuffle="playlistShuffle = $event"
                @update:loop-mode="playlistLoopMode = $event"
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
     * #1727 L5b — `Variant — playlist controls` of `OrigamMediaController.story.vue`:
     * the controller takes a `useMediaPlayer` pair and the shuffle / loop state is
     * the story's own `ref`s bound back through `@update:shuffle` /
     * `@update:loop-mode`, which a scene cannot express.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const audioElPlaylist = ref<HTMLAudioElement | null>(null)
    const { state: statePlaylist, methods: methodsPlaylist } = useMediaPlayer({ mediaRef: audioElPlaylist as never })
    const playlistShuffle = ref(false)
    const playlistLoopMode = ref<'none' | 'all' | 'one'>('none')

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

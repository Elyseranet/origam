
<template>
    <div
            class="story-shell"
            style="display: flex; flex-direction: column; gap: 16px; padding: 16px; max-width: 720px"
    >
        <origam-audio
                v-if="filled === 'controls'"
                :src="SOUND_HELIX_TRACK"
                title="Custom Controls"
                class="story-audio"
                style="width: 100%; max-width: 640px"
        >
            <template #controls="{ playing, methods }">
                <div class="story-slot-controls">
                    <button
                            type="button"
                            @click="playing ? methods.pause() : methods.play()"
                    >
                        {{ playing ? 'Pause' : 'Play' }}
                    </button>
                </div>
            </template>
        </origam-audio>

        <origam-audio
                v-else
                :playlist="DEMO_PLAYLIST"
                class="story-audio"
                style="width: 100%; max-width: 640px"
        >
            <template #playlist="{ tracks, currentIndex, select }">
                <ol class="story-slot-playlist">
                    <li
                            v-for="(track, index) in tracks"
                            :key="track.id ?? index"
                    >
                        <button
                                type="button"
                                :aria-current="index === currentIndex"
                                @click="select(index)"
                        >
                            {{ index + 1 }}. {{ track.title }}
                        </button>
                    </li>
                </ol>
            </template>
        </origam-audio>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The `Slots - controls` and `Slots - playlist` Variants of the Histoire
     * `OrigamAudio` story: `#controls="{ playing, methods }"` and
     * `#playlist="{ tracks, currentIndex, select }"` are scoped slots that take the
     * player's live state and methods, which cannot travel in a JSON scene. `filled`
     * picks the Variant.
     ********************************************************/
    defineProps<{
        filled: 'controls' | 'playlist'
    }>()

    defineSlots<Record<string, never>>()

    const SOUND_HELIX_TRACK = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'

    const DEMO_PLAYLIST = [
        { id: 'sh-1', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', title: 'Daydream', artist: 'SoundHelix', album: 'Examples', cover: 'https://picsum.photos/seed/audio-1/96', duration: 372 },
        { id: 'sh-2', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', title: 'Liftoff', artist: 'SoundHelix', album: 'Examples', cover: 'https://picsum.photos/seed/audio-2/96', duration: 422 },
        { id: 'sh-3', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', title: 'Submerged', artist: 'SoundHelix', album: 'Examples', cover: 'https://picsum.photos/seed/audio-3/96', duration: 366 },
        { id: 'sh-4', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', title: 'Pixel Drift', artist: 'SoundHelix', album: 'Examples', cover: 'https://picsum.photos/seed/audio-4/96', duration: 313 }
    ]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

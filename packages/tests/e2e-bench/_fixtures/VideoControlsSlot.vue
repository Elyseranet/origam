
<template>
    <div
            class="story-shell"
            style="display: flex; flex-direction: column; gap: 16px; padding: 16px; max-width: 960px"
    >
        <origam-video
                :src="BIG_BUCK_BUNNY"
                :poster="BUNNY_POSTER"
                class="story-video"
                style="width: 100%; max-width: 720px"
        >
            <template #controls="{ playing, currentTime, duration, methods }">
                <div
                        class="story-custom-controls"
                        style="position: absolute; bottom: 0; left: 0; right: 0; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 12px"
                >
                    <button
                            type="button"
                            class="story-custom-controls__btn"
                            :aria-label="playing ? 'Pause' : 'Play'"
                            @click="playing ? methods.pause() : methods.play()"
                    >{{ playing ? 'Pause' : 'Play' }}</button>
                    <span class="story-custom-controls__time">
                        {{ formatTimestamp(currentTime) }} / {{ formatTimestamp(duration) }}
                    </span>
                </div>
            </template>
        </origam-video>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The `Slots - Controls` Variant of the Histoire `OrigamVideo` story:
     * `#controls="{ playing, currentTime, duration, methods }"` is a scoped slot that
     * takes the player's live state and methods, which cannot travel in a JSON scene.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const BIG_BUCK_BUNNY = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.720p.vp9.webm'
    const BUNNY_POSTER = 'https://peach.blender.org/wp-content/uploads/title_anouncement.jpg'

    const formatTimestamp = (seconds: number): string => {
        if (!Number.isFinite(seconds) || seconds < 0) return '--:--'
        const total = Math.floor(seconds)

        return `${Math.floor(total / 60).toString().padStart(2, '0')}:${(total % 60).toString().padStart(2, '0')}`
    }

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

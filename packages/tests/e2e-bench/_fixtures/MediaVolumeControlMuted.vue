<template>
    <div class="story-surface">
        <origam-media-volume-control
                :volume="volume"
                :muted="muted"
                mute-label="Mute"
                unmute-label="Unmute"
                volume-label="Volume"
                data-cy="mvc-events-muted"
                @update:muted="onMuted"
        />
        <p class="story-status">
            muted = <strong>{{ muted }}</strong>
        </p>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Events - update:muted` of `OrigamMediaVolumeControl.story.vue`:
     * the story feeds the emitted value back into the `muted` prop and prints it
     * in `.story-status`. A scene cannot hold that state, so the fixture does.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const muted = ref(false)
    const volume = ref(0.7)

    const onMuted = (value: boolean): void => {
        muted.value = value
    }

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

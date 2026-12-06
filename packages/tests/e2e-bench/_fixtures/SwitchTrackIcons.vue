<template>
    <div style="display: flex; flex-direction: column; gap: 16px; padding: 24px;">
        <origam-switch-track :model-value="true">
            <template #track.true="{ color: slotColor }">
                <origam-icon
                        icon="mdi:mdi-check"
                        :color="slotColor"
                />
            </template>
            <template #track.false="{ color: slotColor }">
                <origam-icon
                        icon="mdi:mdi-close"
                        :color="slotColor"
                />
            </template>
        </origam-switch-track>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `#track.true` / `#track.false` receive `{ color }`. `Design` Variant of the Histoire
     * `OrigamSwitchTrack` story.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

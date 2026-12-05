<template>
    <div style="display: flex; gap: 12px; padding: 16px;">
        <origam-btn
                text="Show scrim"
                @click="active = true"
        />
        <origam-overlay-scrim
                :active="active"
                @click="handleClick"
        />
        <span data-cy="scrim-click-count">click count = {{ clicks }}</span>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The `Events - click` Variant of `OrigamOverlayScrim` (#1727, G3): "Show scrim" opens
     * it and its `@click` closes it (`active = false`) while logging — a handler a JSON scene
     * cannot write. The Histoire `logEvent` is read back from a counter instead of the
     * bench's event log, because the close handler has to live here anyway.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const active = ref(false)
    const clicks = ref(0)

    const handleClick = () => {
        clicks.value++
        active.value = false
    }

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

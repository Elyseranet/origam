
<template>
    <div
            class="story-host"
            style="display: flex; gap: 12px; align-items: center; padding: 16px; min-height: 80px"
    >
        <origam-btn
                :text="label"
                @click="active = !active"
        />
        <origam-overlay-scrim
                :active="active"
                :scrim="scrim"
                @click="onScrimClick"
        />
        <span>active={{ active }}</span>
        <span data-cy="scrim-click-count">clicks={{ clicks }}</span>
    </div>
</template>

<script setup lang="ts">
    import { ref, watch } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The `Functional` / `Default` / `Events - click` Variants of the Histoire
     * `OrigamOverlayScrim` story: a button flips `active`, a click on the scrim closes
     * it, and the story shows `active=…`. State owned by the story and handlers on the
     * scrim, so a JSON scene cannot express it. `active` is the Variant's `Active`
     * control (initial value, then `setProps`), `clicks` counts the scrim's `click` emits
     * (the story logged them to Histoire's Events tab).
     ********************************************************/
    const props = withDefaults(defineProps<{
        active?: boolean
        scrim?: boolean | string
        label?: string
    }>(), {
        active: false,
        scrim: true,
        label: 'Toggle scrim'
    })

    defineSlots<Record<string, never>>()

    const active = ref(props.active)
    const clicks = ref(0)

    watch(() => props.active, (value) => { active.value = value })

    const onScrimClick = () => {
        clicks.value++
        active.value = false
    }

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<template>
    <div
            class="story-host"
            :data-playground-instance="attrs['data-playground-instance'] as string"
            style="display: flex; gap: 12px; padding: 16px;"
    >
        <origam-btn
                text="Toggle scrim"
                @click="isActive = !isActive"
        />
        <origam-overlay-scrim
                v-bind="rest"
                :active="isActive"
                @click="isActive = false"
        />
        <span>active={{ isActive }}</span>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The `Functional` / `Default` Variants of `OrigamOverlayScrim` (#1727, G3): a "Toggle
     * scrim" button and a scrim whose `@click` closes it write the same `active` state, which
     * the story keeps in its control state — a JSON scene has no handler to write it. The
     * scene's `active` seeds the state and, changed afterwards (`setProps`, the story's
     * `Active` checkbox), replaces it; other attributes fall through onto the scrim.
     ********************************************************/
    import { computed, ref, useAttrs, watch } from 'vue'

    defineOptions({ inheritAttrs: false })

    // The bench readiness marker (`data-playground-instance`) must sit on the fixture's ROOT; the rest goes to the component.
    const attrs = useAttrs()
    const rest = computed(() => Object.fromEntries(Object.entries(attrs).filter(([key]) => key !== 'data-playground-instance')))

    const props = defineProps<{ active?: boolean }>()

    defineSlots<Record<string, never>>()

    const isActive = ref(props.active ?? false)

    watch(() => props.active, (value) => { isActive.value = value ?? false })

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

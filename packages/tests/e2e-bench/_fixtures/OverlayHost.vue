
<template>
    <div
            class="story-host"
            :style="hostStyle"
    >
        <origam-overlay
                v-model="open"
                v-bind="overlayProps"
        >
            <template #activator="{ props: activator }">
                <origam-btn
                        v-bind="activator"
                        :text="label"
                />
            </template>
            <origam-sheet
                    rounded
                    elevation="8"
                    style="padding: 24px"
            >
                {{ content }}
                <origam-btn
                        text="Close"
                        @click="open = false"
                />
            </origam-sheet>
        </origam-overlay>
    </div>
</template>

<script setup lang="ts">
    import { computed, ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The `Design` / `Functional` / `Default` Variants of the Histoire `OrigamOverlay`
     * story: an `#activator="{ props }"` scoped slot that is bound onto a button, a
     * `v-model` flipped by the activator and by a `Close` button inside the content.
     * Neither travels in a JSON scene. `overlayProps` is `v-bind="state"` (scrim,
     * persistent, disabled, contained, zIndex…), `label` the activator text, `content` the
     * text of the sheet, `functional` the story's `position: relative; min-height: 280px` host.
     ********************************************************/
    const props = withDefaults(defineProps<{
        overlayProps?: Record<string, unknown>
        label: string
        content?: string
        functional?: boolean
    }>(), {
        overlayProps: () => ({}),
        content: 'Overlay content.',
        functional: false
    })

    defineSlots<Record<string, never>>()

    const open = ref(false)

    const hostStyle = computed(() => `display: flex; gap: 12px; padding: 16px;${props.functional ? ' position: relative; min-height: 280px;' : ''}`)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

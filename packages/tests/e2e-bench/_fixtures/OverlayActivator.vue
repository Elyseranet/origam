<template>
    <div
            class="story-host"
            :data-playground-instance="attrs['data-playground-instance'] as string"
            :style="hostStyle"
    >
        <origam-overlay
                v-model="open"
                v-bind="rest"
        >
            <template #activator="{ props: activator }">
                <origam-btn
                        v-bind="activator"
                        :text="activatorText"
                />
            </template>
            <origam-sheet
                    rounded
                    elevation="8"
                    style="padding: 24px;"
            >
                {{ contentText }}
                <origam-btn
                        text="Close"
                        @click="open = false"
                />
            </origam-sheet>
        </origam-overlay>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The `Design` / `Functional` / `Default` Variants of `OrigamOverlay` (#1727, G3): the
     * overlay is opened by a button received through the SCOPED `#activator` slot
     * (`{ props }`), and closed by a "Close" button inside its content that writes
     * `v-model` — neither a JSON scene can express. `activatorText` / `contentText` /
     * `hostStyle` stand in for the strings and the `.story-host` CSS of each Variant; every
     * other scene attribute (`scrim`, `persistent`, `contained`, `zIndex`…) falls through
     * onto the overlay, so a `Hst*` control stays a `setProps`.
     ********************************************************/
    import { computed, ref, useAttrs } from 'vue'

    defineOptions({ inheritAttrs: false })

    // The bench readiness marker (`data-playground-instance`) must sit on the fixture's ROOT; the rest goes to the component.
    const attrs = useAttrs()
    const rest = computed(() => Object.fromEntries(Object.entries(attrs).filter(([key]) => key !== 'data-playground-instance')))

    withDefaults(defineProps<{ activatorText?: string, contentText?: string, hostStyle?: string }>(), {
        activatorText: 'Open',
        contentText: '',
        hostStyle: 'display: flex; gap: 12px; padding: 16px;'
    })

    defineSlots<Record<string, never>>()

    const open = ref(false)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

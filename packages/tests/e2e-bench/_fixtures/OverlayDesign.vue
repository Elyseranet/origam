<template>
    <div>
        <origam-overlay
                v-model="open"
                scrim
                transition
        >
            <template #activator="{ props: activator }">
                <origam-btn
                        v-bind="activator"
                        text="Open (design)"
                />
            </template>
            <origam-sheet
                    rounded
                    elevation="8"
                    style="padding: 24px;"
            >
                Design variant.
                <origam-btn
                        text="Close"
                        @click="open = false"
                />
            </origam-sheet>
        </origam-overlay>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * Scoped `#activator` slot, `Design` Variant of the Histoire `OrigamOverlay` story.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const open = ref(false)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

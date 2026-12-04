<template>
    <div style="padding: 16px; position: relative; min-height: 120px;">
        <origam-btn text="Show with prepend" @click="prependSlotOpen = true"/>
        <origam-snackbar v-model="prependSlotOpen" text="With prepend icon." :timeout="-1">
            <template #prepend>
                <origam-icon :icon="MDI_ICONS.HEART"/>
            </template>
        </origam-snackbar>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Prepend" (#1727, lot L4)
     *
     * @description
     * Ported from variant #5 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'
    import { MDI_ICONS } from 'origam/enums'

    defineSlots<Record<string, never>>()

    const prependSlotOpen = ref(false)

    defineExpose({})
</script>

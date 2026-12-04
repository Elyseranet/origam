<template>
    <div style="padding: 16px;">
        <origam-dialog v-model="slotHeaderPrependOpen" title="With prepend icon">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open"/>
            </template>
            <template #header-prepend>
                <origam-icon :icon="MDI_ICONS.INFORMATION" :size="28"/>
            </template>
            <template #content>
                <p style="padding: 0 16px;">Custom header-prepend slot.</p>
            </template>
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Header Prepend" (#1727, lot L4)
     *
     * @description
     * Ported from variant #13 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'
    import { MDI_ICONS } from 'origam/enums'

    defineSlots<Record<string, never>>()

    const slotHeaderPrependOpen  = ref(false)

    defineExpose({})
</script>

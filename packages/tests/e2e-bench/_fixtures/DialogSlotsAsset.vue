<template>
    <div style="padding: 16px;">
        <origam-dialog v-model="slotAssetOpen" title="Asset slot">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open"/>
            </template>
            <template #asset>
                <origam-icon :icon="MDI_ICONS.STAR" :size="48"/>
            </template>
            <template #content>
                <p style="padding: 0 16px;">Custom asset slot demo.</p>
            </template>
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Asset" (#1727, lot L4)
     *
     * @description
     * Ported from variant #6 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'
    import { MDI_ICONS } from 'origam/enums'

    defineSlots<Record<string, never>>()

    const slotAssetOpen      = ref(false)

    defineExpose({})
</script>

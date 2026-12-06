<template>
    <div style="padding: 16px;">
        <origam-dialog v-model="slotHeaderSubtitleOpen" title="With subtitle">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open"/>
            </template>
            <template #header-subtitle>
                <span>Custom subtitle slot</span>
            </template>
            <template #content>
                <p style="padding: 0 16px;">Content here.</p>
            </template>
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Header Subtitle" (#1727, lot L4)
     *
     * @description
     * Ported from variant #14 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const slotHeaderSubtitleOpen = ref(false)

    defineExpose({})
</script>

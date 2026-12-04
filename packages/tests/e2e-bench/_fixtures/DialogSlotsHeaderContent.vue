<template>
    <div style="padding: 16px;">
        <origam-dialog v-model="slotHeaderContentOpen">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open"/>
            </template>
            <template #header-content>
                <span style="font-style: italic;">Custom header-content slot</span>
            </template>
            <template #content>
                <p style="padding: 0 16px;">Content here.</p>
            </template>
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Header Content" (#1727, lot L4)
     *
     * @description
     * Ported from variant #12 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const slotHeaderContentOpen  = ref(false)

    defineExpose({})
</script>

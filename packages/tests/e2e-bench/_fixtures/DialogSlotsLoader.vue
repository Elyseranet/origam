<template>
    <div style="padding: 16px;">
        <origam-dialog v-model="slotLoaderOpen" title="Loader slot">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open"/>
            </template>
            <template #loader>
                <span>Loading…</span>
            </template>
            <template #content>
                <p style="padding: 0 16px;">Content here.</p>
            </template>
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Loader" (#1727, lot L4)
     *
     * @description
     * Ported from variant #16 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const slotLoaderOpen     = ref(false)

    defineExpose({})
</script>

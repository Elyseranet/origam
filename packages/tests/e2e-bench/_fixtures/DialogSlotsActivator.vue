<template>
    <div style="padding: 16px;">
        <origam-dialog v-model="slotActivatorOpen" title="Activator slot">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open (custom activator)"/>
            </template>
            <template #content>
                <p style="padding: 0 16px;">Custom activator slot demo.</p>
            </template>
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Activator" (#1727, lot L4)
     *
     * @description
     * Ported from variant #5 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const slotActivatorOpen  = ref(false)

    defineExpose({})
</script>

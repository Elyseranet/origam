<template>
    <div style="padding: 16px;">
        <origam-dialog v-model="slotHeaderAppendOpen" title="Header append slot">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open"/>
            </template>
            <template #header-append>
                <origam-icon :icon="MDI_ICONS.HEART" :size="20"/>
            </template>
            <template #content>
                <p style="padding: 0 16px;">Content here.</p>
            </template>
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Header Append" (#1727, lot L4)
     *
     * @description
     * Ported from variant #11 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'
    import { MDI_ICONS } from 'origam/enums'

    defineSlots<Record<string, never>>()

    const slotHeaderAppendOpen   = ref(false)

    defineExpose({})
</script>

<template>
    <div style="padding: 16px;">
        <origam-dialog v-model="slotFooterOpen" title="Footer slot">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open"/>
            </template>
            <template #content>
                <p style="padding: 0 16px;">Content here.</p>
            </template>
            <template #footer>
                <div style="padding: 8px 16px; display: flex; gap: 8px; justify-content: flex-end;">
                    <origam-btn text="Cancel" @click="slotFooterOpen = false"/>
                    <origam-btn bg-color="primary" color="white" text="Confirm" @click="slotFooterOpen = false"/>
                </div>
            </template>
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Footer" (#1727, lot L4)
     *
     * @description
     * Ported from variant #9 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const slotFooterOpen     = ref(false)

    defineExpose({})
</script>

<template>
    <div style="padding: 16px; position: relative; min-height: 120px;">
        <origam-btn text="Show custom text" @click="textSlotOpen = true"/>
        <origam-snackbar v-model="textSlotOpen" :timeout="-1">
            <template #text>
                <strong>Custom</strong> text slot content.
            </template>
        </origam-snackbar>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Text" (#1727, lot L4)
     *
     * @description
     * Ported from variant #6 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const textSlotOpen = ref(false)

    defineExpose({})
</script>

<template>
    <div style="padding: 16px; position: relative; min-height: 120px;">
        <origam-btn text="Show" @click="defaultSlotOpen = true"/>
        <origam-snackbar v-model="defaultSlotOpen" :timeout="-1">
            <span><strong>Custom</strong> default slot content</span>
        </origam-snackbar>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Default" (#1727, lot L4)
     *
     * @description
     * Ported from variant #4 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const defaultSlotOpen = ref(false)

    defineExpose({})
</script>

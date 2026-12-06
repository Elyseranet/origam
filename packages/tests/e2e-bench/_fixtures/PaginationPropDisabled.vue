<template>
    <origam-pagination v-model="page" :length="10" disabled/>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Prop — disabled" (#1727, lot L4)
     *
     * @description
     * Ported from variant #16 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const page = ref(1)

    defineExpose({})
</script>

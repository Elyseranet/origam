<template>
    <div style="display: flex; flex-direction: column; gap: 12px;">
        <origam-pagination v-model="page" :length="50" :total-visible="7"/>
        <origam-pagination v-model="page" :length="50" :total-visible="5"/>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Length and total visible" (#1727, lot L4)
     *
     * @description
     * Ported from variant #13 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const page = ref(1)

    defineExpose({})
</script>

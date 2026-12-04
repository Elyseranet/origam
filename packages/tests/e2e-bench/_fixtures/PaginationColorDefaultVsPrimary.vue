<template>
    <div style="display: flex; flex-direction: column; gap: 16px;">
        <origam-pagination v-model="page" :length="10" data-cy="pagination-default-look"/>
        <origam-pagination v-model="page" :length="10" color="primary" data-cy="pagination-primary-look"/>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Color — default vs primary" (#1727, lot L4)
     *
     * @description
     * Ported from variant #15 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const page = ref(1)

    defineExpose({})
</script>

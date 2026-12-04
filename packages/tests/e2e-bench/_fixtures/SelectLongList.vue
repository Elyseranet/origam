<template>
    <origam-select
            :items="longItems"
            label="Long list"
            data-cy="select-long-list"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Long list" (#1727, lot L4)
     *
     * @description
     * Ported from variant #30 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/


    defineSlots<Record<string, never>>()

    const longItems =Array.from({ length: 30 }, (_, i) => `Option ${ i + 1 }`)

    defineExpose({})
</script>

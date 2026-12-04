<template>
    <div style="display: flex; align-items: center; gap: 8px;">
        <span>Segment A</span>
        <origam-breadcrumb-divider divider="/">
            <template #default>
                <strong>»</strong>
            </template>
        </origam-breadcrumb-divider>
        <span>Segment B</span>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Default" (#1727, lot L4)
     *
     * @description
     * Ported from variant #1 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/


    defineSlots<Record<string, never>>()

    defineExpose({})
</script>

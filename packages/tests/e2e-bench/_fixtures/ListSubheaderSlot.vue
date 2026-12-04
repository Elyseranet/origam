<template>
    <origam-list :items="ITEMS_WITH_SUBHEADER">
        <template #subheader="{ title }">
            <origam-list-subheader :title="`★ ${title}`" />
        </template>
    </origam-list>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Slots - Subheader` of `OrigamList.story.vue`: the
     * `#subheader` slot receives `{ title }`, so a scene cannot carry it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const ITEMS_WITH_SUBHEADER = [
        { type: 'subheader', title: 'Fruits' },
        { type: 'item', title: 'Apple' },
        { type: 'item', title: 'Banana' },
        { type: 'subheader', title: 'Vegetables' },
        { type: 'item', title: 'Carrot' }
    ]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

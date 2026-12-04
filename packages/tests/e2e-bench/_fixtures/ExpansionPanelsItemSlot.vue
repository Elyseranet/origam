<template>
    <origam-expansion-panels :items="PANEL_ITEMS">
        <template #item="{ item, index, expandIcon, collapseIcon }">
            <origam-expansion-panel
                    :title="`[${index + 1}] ${item.title}`"
                    :content="item.content"
                    :expand-icon="expandIcon"
                    :collapse-icon="collapseIcon"
            />
        </template>
    </origam-expansion-panels>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Slots - Item` of `OrigamExpansionPanels.story.vue`: the `#item`
     * slot receives `{ item, index, expandIcon, collapseIcon }`, so a scene cannot
     * carry it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const PANEL_ITEMS = [
        { title: 'Item A', content: 'Content for item A' },
        { title: 'Item B', content: 'Content for item B' },
        { title: 'Item C', content: 'Content for item C' }
    ]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

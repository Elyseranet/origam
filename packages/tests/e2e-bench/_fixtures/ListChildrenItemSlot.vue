<template>
    <origam-list :items="GROUPED_ITEMS">
        <template #childrenItem="{ item, index }">
            <origam-list-item
                    :title="item.title"
                    prepend-icon="mdi:mdi-star"
                    :data-cy="`children-item-${index}`"
            />
        </template>
    </origam-list>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Slots - ChildrenItem` of `OrigamList.story.vue`: the
     * `#childrenItem` slot receives `{ item, index }`, so a scene cannot carry it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const GROUPED_ITEMS = [
        { type: 'group', title: 'Category A', children: [{ title: 'Item A-1' }, { title: 'Item A-2' }] },
        { type: 'group', title: 'Category B', children: [{ title: 'Item B-1' }] }
    ]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<template>
    <origam-list :items="GROUPED_ITEMS">
        <template #groupActivator="{ props, events, toggleIcon }">
            <origam-list-item
                    v-bind="props"
                    :append-icon="toggleIcon"
                    prepend-icon="mdi:mdi-folder"
                    title="Custom Activator"
                    v-on="events"
            />
        </template>
    </origam-list>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Slots - GroupActivator` of `OrigamList.story.vue`: the
     * `#groupActivator` slot receives `{ props, isOpen, events, toggleIcon }`,
     * so a scene cannot carry it.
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

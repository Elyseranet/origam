<template>
    <origam-list :items="SELECTABLE_ITEMS">
        <template #item="{ itemProps }">
            <origam-list-item
                    v-bind="itemProps"
                    prepend-icon="mdi:mdi-star"
            />
        </template>
    </origam-list>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Slots - Item` of `OrigamList.story.vue`: the `#item` slot
     * receives `{ itemProps }`, so a scene cannot carry it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const SELECTABLE_ITEMS = [
        { type: 'item', title: 'Option one', value: 'one' },
        { type: 'item', title: 'Option two', value: 'two' },
        { type: 'item', title: 'Option three', value: 'three' }
    ]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

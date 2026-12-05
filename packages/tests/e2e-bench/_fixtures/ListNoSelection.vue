<template>
    <origam-list
            density="default"
            lines="one"
    >
        <origam-list-item title="Item one" />
        <origam-list-item
                title="Item two"
                subtitle="With subtitle"
        />
        <origam-list-item
                title="Item three"
                prepend-icon="mdi:mdi-star"
        />
    </origam-list>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — the `Design` Variant of `OrigamList.story.vue`, which binds NO
     * listener. The bench relays every declared emit of a scene instance, and a
     * list that has an `onUpdate:selected` listener announces itself as a
     * `listbox` (#424): the selection mode is chosen by that very listener. The
     * fixture is not an instance of `OrigamList` for the bench, so none is bound.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<template>
    <origam-list nav>
        <origam-list-item
                data-cy="list-link-row"
                title="Participants"
                href="#participants"
        />
        <origam-list-item
                title="Events"
                href="#events"
        />
    </origam-list>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Functional - Link rows` of `OrigamList.story.vue`, which binds
     * NO listener (see `ListNoSelection.vue`: a listener on `update:selected`
     * flips the list to `listbox` / `option`, and #1249 is about the `list` mode).
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

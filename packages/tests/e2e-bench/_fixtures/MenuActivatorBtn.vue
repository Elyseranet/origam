<template>
    <div style="padding: 48px; display: flex; justify-content: center;">
        <origam-menu
                :offset="8"
                :items="ITEMS"
        >
            <template #activator="{ props: activatorProps }">
                <origam-btn
                        v-bind="activatorProps"
                        text="Design preview"
                />
            </template>
        </origam-menu>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — the `Design` Variant of `OrigamMenu.story.vue`: the
     * `#activator` slot receives `{ props }` that must be bound onto the
     * trigger, so a scene cannot carry it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const ITEMS = [
        { title: 'Edit', prependIcon: 'mdi-pencil' },
        { title: 'Duplicate', prependIcon: 'mdi-content-copy' },
        { title: 'Delete', prependIcon: 'mdi-delete' }
    ]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

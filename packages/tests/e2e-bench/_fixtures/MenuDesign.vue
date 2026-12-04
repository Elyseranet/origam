<template>
    <div style="padding: 48px; display: flex; justify-content: center;">
        <origam-menu
                :items="ITEMS"
                :offset="8"
        >
            <template #activator="{ props: a }">
                <origam-btn
                        v-bind="a"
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
     * Scoped `#activator` slot, as in the `Design` Variant of the Histoire `OrigamMenu` story.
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

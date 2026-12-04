<template>
    <div style="padding: 48px; display: flex; justify-content: center;">
        <origam-menu :items="defaultItems">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" bg-color="primary" color="white" text="Custom activator slot"/>
            </template>
        </origam-menu>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Activator" (#1727, lot L4)
     *
     * @description
     * Ported from variant #5 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/


    defineSlots<Record<string, never>>()

    const defaultItems = [
            { title: 'Edit', prependIcon: 'mdi-pencil' },
            { title: 'Duplicate', prependIcon: 'mdi-content-copy' },
            { title: 'Delete', prependIcon: 'mdi-delete' }
        ]

    defineExpose({})
</script>

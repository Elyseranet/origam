<template>
    <div style="padding: 48px; display: flex; align-items: center; justify-content: center;">
        <div
                style="padding: 40px; border: 2px dashed var(--origam-color__border---subtle, #ccc); text-align: center; border-radius: 8px; cursor: context-menu;"
                data-cy="contextual-menu-icons-zone"
        >
            Right-click to see icon items
        </div>
        <origam-contextual-menu :items="richItems"/>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Prop — items with icons" (#1727, lot L4)
     *
     * @description
     * Ported from variant #4 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/


    defineSlots<Record<string, never>>()

    const richItems = [
            { title: 'Edit', prependIcon: 'mdi-pencil' },
            { title: 'Duplicate', prependIcon: 'mdi-content-copy' },
            { title: 'Delete', prependIcon: 'mdi-delete' }
        ]

    defineExpose({})
</script>

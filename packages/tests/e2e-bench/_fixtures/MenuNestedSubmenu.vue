<template>
    <div style="padding: 48px; display: flex; justify-content: center;">
        <origam-menu :items="nestedItems">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open File Menu"/>
            </template>
        </origam-menu>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Nested submenu" (#1727, lot L4)
     *
     * @description
     * Ported from variant #8 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/


    defineSlots<Record<string, never>>()

    const nestedItems = [
            {
                title: 'File',
                children: [
                    { title: 'New', prependIcon: 'mdi-file-plus' },
                    { title: 'Open', prependIcon: 'mdi-folder-open' }
                ]
            },
            { title: 'Settings', prependIcon: 'mdi-cog' }
        ]

    defineExpose({})
</script>

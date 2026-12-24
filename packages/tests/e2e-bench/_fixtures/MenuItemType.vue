<template>
    <div style="padding: 48px; display: flex; gap: 240px; align-items: flex-start;">
        <origam-menu :items="items">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Actions"/>
            </template>
        </origam-menu>
        <origam-menu :items="items" open-on-hover :open-on-click="false">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Hover"/>
            </template>
        </origam-menu>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — #752, structural `items` in a menu
     ********************************************************/
    defineSlots<Record<string, never>>()

    const items = [
        { type: 'subheader', title: 'Edit' },
        { title: 'Cut' },
        { type: 'divider' },
        { title: 'Delete' }
    ]

    defineExpose({})
</script>

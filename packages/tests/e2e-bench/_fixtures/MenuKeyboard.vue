<template>
    <div style="padding: 48px; display: flex; gap: 48px; align-items: flex-start;">
        <origam-btn data-cy="before" text="Before"/>
        <origam-menu :items="items" @select="handleSelect">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" data-cy="trigger" text="File"/>
            </template>
        </origam-menu>
        <origam-contextual-menu :items="items" @select="handleSelect">
            <template #activator="{ props: a }">
                <div v-bind="a" data-cy="zone" tabindex="0" style="padding: 24px; border: 1px dashed;">Zone</div>
            </template>
        </origam-contextual-menu>
        <origam-list data-cy="plain">
            <origam-list-item title="Plain row" link/>
        </origam-list>
        <output data-cy="selected">{{ selected }}</output>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — #2056, APG « Menu Button » keyboard contract
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const items = [
        { title: 'New' },
        { title: 'Open recent', children: [{ title: 'Alpha' }, { title: 'Beta' }] },
        { title: 'Save' },
        { title: 'Print' }
    ]

    const selected = ref('')

    const handleSelect = (item: { title?: unknown }) => {
        selected.value += `${String(item.title)};`
    }

    defineExpose({})
</script>

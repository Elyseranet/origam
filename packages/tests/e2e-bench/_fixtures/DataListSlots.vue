
<template>
    <origam-data-list
            v-if="variant === 'item'"
            :items="BASIC_ITEMS"
    >
        <template #item="{ item }">
            <div style="display: flex; justify-content: space-between; padding: 4px 0">
                <strong>{{ item.title?.text }}</strong>
                <span>{{ item.text?.[0]?.text }}</span>
            </div>
        </template>
    </origam-data-list>

    <origam-data-list
            v-else-if="variant === 'item-title'"
            :items="BASIC_ITEMS"
    >
        <template #item.title="slotProps">
            <em>{{ slotProps }}</em>
        </template>
    </origam-data-list>

    <origam-data-list
            v-else-if="variant === 'value'"
            mode="kv"
            :items="KV_ITEMS"
    >
        <template #value="{ key, value }">
            <a
                    v-if="key === 'Owner'"
                    href="#owner-profile"
            >{{ value }}</a>
            <span v-else>{{ value }}</span>
        </template>
    </origam-data-list>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * Scoped-slot Variants of the Histoire `OrigamDataList` story (`Slots - Item`,
     * `Slots - Item.title`, `Slots - Value (KV mode)`): the slots receive
     * `{ item }` / `{ key, value }` and cannot travel in a JSON scene. `variant`
     * picks which one is rendered.
     ********************************************************/
    defineProps<{
        variant: 'item' | 'item-title' | 'value'
    }>()

    defineSlots<Record<string, never>>()

    const BASIC_ITEMS = [
        { title: { text: 'Status' }, text: [{ text: 'Active' }] },
        { title: { text: 'Created' }, text: [{ text: '2024-01-15' }] },
        { title: { text: 'Owner' }, text: [{ text: 'Alice Dupont' }] },
        { title: { text: 'Priority' }, text: [{ text: 'High' }] }
    ]

    const KV_ITEMS = [
        { key: 'Status', value: 'Active' },
        { key: 'Owner', value: 'Arnaud Martin' },
        { key: 'Created at', value: 'Apr 12, 2026' },
        { key: 'Priority', value: 'High' }
    ]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

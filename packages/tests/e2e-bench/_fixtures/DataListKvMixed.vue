
<template>
    <origam-data-list
            mode="kv"
            :items="ITEMS"
    />
</template>

<script setup lang="ts">
    import { markRaw } from 'vue'
    import { OrigamChip } from 'origam/components'

    /*********************************************************
     * Global
     *
     * @description
     * The `Slots - KV component-value cells` Variant of the Histoire
     * `OrigamDataList` story: a KV value can be `{ component, props }`, and a
     * component reference cannot travel in a JSON scene.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const RawChip = markRaw(OrigamChip)

    const ITEMS = [
        { key: 'Status', value: { component: RawChip, props: { text: 'Active', bgColor: 'success' } } },
        { key: 'Owner', value: 'Arnaud Martin' },
        { key: 'Created at', value: 'Apr 12, 2026' },
        { key: 'Priority', value: { component: RawChip, props: { text: 'High', bgColor: 'danger' } } }
    ]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

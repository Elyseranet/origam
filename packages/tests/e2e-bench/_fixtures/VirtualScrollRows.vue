
<template>
    <div class="story-shell">
        <origam-virtual-scroll
                :items="rows"
                :item-height="itemHeight"
                :height="height"
                class="story-host"
                style="width: 100%; max-width: 480px"
        >
            <template #item="{ item, index }">
                <div
                        class="story-row"
                        :style="{ height: `${itemHeight}px`, minHeight: `${itemHeight}px`, lineHeight: `${itemHeight}px` }"
                        :data-cy="`row-${index}`"
                >{{ item.label }}</div>
            </template>
        </origam-virtual-scroll>
    </div>
</template>

<script setup lang="ts">
    import { computed } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The `Design` / `Default` Variants of the Histoire `OrigamVirtualScroll` story:
     * the `#item="{ item, index }"` slot is scoped, so it cannot travel in a JSON
     * scene. `rowCount` is 200 (`Design`) or 1000 (`Default`); the rows are the
     * story's `Row #0000` labels.
     ********************************************************/
    const props = withDefaults(defineProps<{
        itemHeight?: number
        height?: number
        rowCount?: number
    }>(), {
        itemHeight: 48,
        height: 320,
        rowCount: 200
    })

    defineSlots<Record<string, never>>()

    const rows = computed(() => Array.from({ length: props.rowCount }, (_, i) => ({ id: i, label: `Row #${i.toString().padStart(4, '0')}` })))

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

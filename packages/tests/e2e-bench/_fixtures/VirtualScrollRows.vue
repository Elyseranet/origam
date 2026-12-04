<template>
    <div class="story-shell">
        <origam-virtual-scroll
                :item-height="48"
                :height="320"
                :items="ROWS"
                class="story-host"
        >
            <template #item="{ item, index }">
                <div
                        class="story-row"
                        :style="{ height: '48px', minHeight: '48px', lineHeight: '48px' }"
                        :data-cy="`row-design-${index}`"
                >{{ item.label }}</div>
            </template>
        </origam-virtual-scroll>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `#item` receives `{ item, index }`. `Design` Variant of the Histoire `OrigamVirtualScroll` story
     * (200 rows).
     ********************************************************/
    defineSlots<Record<string, never>>()

    const ROWS = Array.from({ length: 200 }, (_, i) => ({ id: i, label: `Row ${i + 1}` }))

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<style scoped>
    /* the Histoire story's own scoped CSS, verbatim — the layout it measured */
    .story-shell { display: flex; flex-direction: column; gap: 12px; }
    .story-host {
        width: 100%;
        max-width: 480px;
        border: 1px solid var(--origam-color__border---subtle, rgba(0, 0, 0, 0.12));
        border-radius: 6px;
    }
    .story-row {
        display: flex;
        align-items: center;
        padding: 0 16px;
        height: 48px;
        min-height: 48px;
        font: 0.875rem/1 system-ui, sans-serif;
        border-bottom: 1px solid var(--origam-color__border---subtle, rgba(0, 0, 0, 0.06));
        box-sizing: border-box;
    }
</style>

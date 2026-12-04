<template>
    <div style="display: flex; flex-direction: column; gap: 12px;">
        <origam-virtual-scroll
                ref="vs"
                :items="ROWS"
                :item-height="48"
                :height="320"
                :scroll-duration="300"
                scroll-easing="easeInOutCubic"
                style="width: 100%; max-width: 480px; border: 1px solid rgba(0, 0, 0, 0.12); border-radius: 6px;"
        >
            <template #item="{ item, index }">
                <div
                        :style="ROW_STYLE"
                        :data-cy="`row-functional-${index}`"
                >{{ item.label }}</div>
            </template>
        </origam-virtual-scroll>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button
                    v-for="target in TARGETS"
                    :key="target.label"
                    type="button"
                    :style="BTN_STYLE"
                    @click="vs?.scrollToIndex(target.index)"
            >{{ target.label }}</button>
        </div>
    </div>
</template>

<script setup lang="ts">
    import { ref, shallowRef } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * `Functional` Variant of the Histoire VirtualScroll story (1000 rows, 48 px,
     * 300 ms `easeInOutCubic`): the scoped `#item` slot and the template ref
     * calling `scrollToIndex` cannot travel in a JSON scene (G3/G4).
     ********************************************************/
    defineSlots<Record<string, never>>()

    const ROWS = shallowRef(Array.from({ length: 1000 }, (_, i) => ({ id: i, label: `Row #${i.toString().padStart(4, '0')}` })))

    const TARGETS = [
        { label: 'Top', index: 0 },
        { label: 'Index 500', index: 500 },
        { label: 'End', index: 999 }
    ]

    const ROW_STYLE = 'display: flex; align-items: center; padding: 0 16px; height: 48px; min-height: 48px; line-height: 48px; font: 0.875rem/48px system-ui, sans-serif; border-bottom: 1px solid rgba(0, 0, 0, 0.06); box-sizing: border-box;'
    const BTN_STYLE = 'appearance: none; border: 1px solid currentColor; background: transparent; color: inherit; padding: 6px 12px; border-radius: 6px; cursor: pointer; font: inherit;'

    const vs = ref<{ scrollToIndex: (index: number) => void } | null>(null)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

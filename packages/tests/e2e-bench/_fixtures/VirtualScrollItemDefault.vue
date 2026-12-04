
<template>
    <div class="story-shell">
        <origam-virtual-scroll-item class="story-row">
            <div class="story-content">
                <p class="story-line">Content line 1</p>
            </div>
        </origam-virtual-scroll-item>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The `Default` Variant of the Histoire `OrigamVirtualScrollItem` story.
     * `OrigamVirtualScrollItem` is not in the playground catalogue (it is the
     * inner row of `OrigamVirtualScroll`), so a scene cannot name it directly.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

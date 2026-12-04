
<template>
    <div class="story-shell">
        <origam-virtual-scroll-item
                renderless
                @update:height="height = $event"
        >
            <template #renderless="{ itemRef }">
                <article
                        :ref="itemRef"
                        class="story-card"
                        data-cy="renderless-card"
                >
                    <h4>Renderless slot</h4>
                    <p>Consumer owns the host element.</p>
                </article>
            </template>
        </origam-virtual-scroll-item>
        <div class="story-status">Last height: <strong data-cy="renderless-height">{{ height ?? 'pending' }}</strong></div>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The `Slots - Renderless` Variant of the Histoire `OrigamVirtualScrollItem`
     * story: the `#renderless="{ itemRef }"` slot hands the consumer a template ref
     * function, so it cannot travel in a JSON scene. The last emitted height is
     * shown in `renderless-height`.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const height = ref<number | undefined>(undefined)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

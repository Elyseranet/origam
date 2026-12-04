<template>
    <origam-infinite-scroll
            height="300px"
            side="end"
            mode="intersect"
            @load="onLoad"
    >
        <div
                v-for="item in items"
                :key="item"
                :style="ROW_STYLE"
        >
            Item {{ item }}
        </div>
    </origam-infinite-scroll>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * `Design` Variant of the Histoire InfiniteScroll story: 20 rows, `@load`
     * appends 10 more after 800 ms until 60, then reports `empty`. The handler
     * receives `{ done }` and cannot travel in a JSON scene.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const ROW_STYLE = 'padding: 12px; border-bottom: 1px solid #e0e0e0;'

    const items = ref(Array.from({ length: 20 }, (_, i) => i + 1))

    const onLoad = ({ done }: { side: string, done: (status: string) => void }) => {
        const currentMax = items.value[items.value.length - 1] ?? 0

        if (currentMax >= 60) {
            done('empty')
            return
        }

        setTimeout(() => {
            items.value = [...items.value, ...Array.from({ length: 10 }, (_, i) => currentMax + i + 1)]
            done('ok')
        }, 800)
    }

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

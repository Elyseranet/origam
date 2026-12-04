
<template>
    <origam-infinite-scroll
            :side="side"
            :mode="mode"
            :height="height"
            @load="onLoad"
    >
        <div
                v-for="item in items"
                :key="item"
                class="is-list-item"
        >
            Item {{ item }}
        </div>
        <template
                v-if="emptyText"
                #empty
        >
            <div class="is-slot-feedback">{{ emptyText }}</div>
        </template>
    </origam-infinite-scroll>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The Variants of the Histoire `OrigamInfiniteScroll` story all hang a
     * `@load` handler (a function, which cannot travel in a JSON scene) on a list
     * of `Item N` rows. `loadResult` picks what the handler reports: `grow`
     * appends 10 rows then `done('ok')` (the story's 800 ms handler, up to 60),
     * `empty` answers `done('empty')` at once (`Slots - Empty`). `emptyText` fills
     * the `#empty` slot.
     ********************************************************/
    const props = withDefaults(defineProps<{
        side?: string
        mode?: string
        height?: string
        itemCount?: number
        loadResult?: 'grow' | 'empty'
        emptyText?: string
    }>(), {
        side: 'end',
        mode: 'intersect',
        height: '300px',
        itemCount: 20,
        loadResult: 'grow',
        emptyText: ''
    })

    defineSlots<Record<string, never>>()

    const items = ref(Array.from({ length: props.itemCount }, (_, i) => i + 1))

    const onLoad = ({ done }: { side: string, done: (status: string) => void }) => {
        if (props.loadResult === 'empty') {
            done('empty')
            return
        }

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


<template>
    <div class="story-shell">
        <div class="story-actions">
            <button
                    class="story-toggle"
                    :data-cy="`toggle-${cy}`"
                    @click="shown = !shown"
            >Toggle</button>
            <button
                    class="story-toggle"
                    data-cy="group-add"
                    @click="items.push(items.length + 1)"
            >Add item</button>
            <button
                    class="story-toggle"
                    data-cy="group-remove"
                    @click="items.pop()"
            >Remove item</button>
        </div>
        <div
                :class="{ 'story-window': wrap }"
                :style="wrap ? 'position: relative; min-width: 300px; min-height: 80px; overflow: hidden' : undefined"
        >
            <component
                    :is="resolveComponent(component)"
                    v-bind="transitionProps"
            >
                <template v-if="transitionProps.group">
                    <div
                            v-for="item in items"
                            :key="item"
                            class="story-target"
                            :data-cy="`target-group-${item}`"
                    >Item {{ item }}</div>
                </template>
                <div
                        v-else-if="shown"
                        class="story-target"
                        :data-cy="`target-${cy}`"
                >Playground</div>
            </component>
        </div>
    </div>
</template>

<script setup lang="ts">
    import { ref, resolveComponent } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The shape every Histoire story of the Transition family (`OrigamTransition`,
     * `OrigamFade`, `OrigamScaleRotate`, …, `OrigamSnack`) repeats: a toggle button
     * flipping a `v-if`, a target inside the transition, and (for `group`) a list of
     * `Item N` rows with add / remove buttons. A toggle flips local state and a target
     * is a child of the transition, which a JSON scene cannot do, so one fixture covers
     * the 15 stories. `component` is the kebab tag of the transition under test,
     * `transitionProps` the props of its story (`v-bind="state"`), `cy` the suffix of
     * the toggle / target data-cy (`playground`, `design`, `functional`), `wrap` the
     * `.story-window` frame of the window transitions.
     ********************************************************/
    withDefaults(defineProps<{
        component: string
        transitionProps?: Record<string, unknown>
        cy?: string
        wrap?: boolean
    }>(), {
        transitionProps: () => ({}),
        cy: 'playground',
        wrap: false
    })

    defineSlots<Record<string, never>>()

    const shown = ref(false)
    const items = ref([1, 2])

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

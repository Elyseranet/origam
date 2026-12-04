<template>
    <origam-breadcrumb
            :color="state.color"
            :padding="state.padding"
            :margin="state.margin"
            :bg-color="state.bgColor"
            :density="state.density"
            :rounded="state.rounded"
            :elevation="state.elevation"
            :border="state.border"
            :border-color="state.borderColor"
            :border-style="state.borderStyle"
            :divider="state.divider"
            :items="items"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Design" (#1727, lot L4)
     *
     * @description
     * Ported from variant #0 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { reactive, useAttrs, onBeforeUpdate } from 'vue'
    import type { TBreadcrumbItem } from 'origam/types'

    defineSlots<Record<string, never>>()

    const items: Array<TBreadcrumbItem> = [
            { title: 'Home',    href: '/'        },
            { title: 'Section', href: '/section' },
            { title: 'Current'                   },
        ]

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = { color: undefined, bgColor: undefined, density: 'default', rounded: undefined, elevation: undefined, border: false, borderColor: undefined, borderStyle: undefined, divider: '/' }
    const attrs = useAttrs()
    const state = reactive<Record<string, any>>({ ...INIT, ...attrs })
    // `attrs` is not reactive: copy what `setProps` CHANGED into `state` before each update, so a slot function reading it in
    // a child's render re-runs, and a value the Variant itself wrote (a click handler) is not overwritten by an unchanged prop.
    let seen: Record<string, unknown> = { ...attrs }
    onBeforeUpdate(() => {
        for (const key of Object.keys(attrs)) if (attrs[key] !== seen[key]) state[key] = attrs[key]
        seen = { ...attrs }
    })

    defineExpose({})
</script>

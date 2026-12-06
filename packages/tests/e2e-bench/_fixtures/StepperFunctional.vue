<template>
    <origam-stepper
            :items="defaultItems"
            :model-value="state.modelValue"
            :orientation="state.orientation"
            :clickable="state.clickable"
            :show-connectors="state.showConnectors"
            @update:model-value="state.modelValue = $event"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Functional" (#1727, lot L4)
     *
     * @description
     * Ported from variant #1 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { reactive, useAttrs, onBeforeUpdate } from 'vue'
    import type { IStepperItem } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const defaultItems: Array<IStepperItem> = [
            { title: 'Account', subtitle: 'Email & password' },
            { title: 'Profile', subtitle: 'Personal info' },
            { title: 'Plan', subtitle: 'Choose plan' },
            { title: 'Confirm', subtitle: 'Review & submit' }
        ]

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = { modelValue: 1, orientation: 'horizontal', clickable: false, showConnectors: true }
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

<template>
    <origam-breadcrumb>
        <ol class="origam-breadcrumb__items">
            <li class="origam-breadcrumb__item">
                <origam-breadcrumb-item
                        :bg-color="state.bgColor"
                        :hover="resolveHoverState(state.hover)"
                        :active="resolveActiveState(state.active)"
                        title="Breadcrumb item"
                        href="/"
                />
            </li>
        </ol>
    </origam-breadcrumb>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "State" (#1727, lot L4)
     *
     * @description
     * Ported from variant #1 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { reactive, useAttrs, onBeforeUpdate } from 'vue'

    defineSlots<Record<string, never>>()

    /** Histoire stored the control's option LABEL and resolved it back; a scene prop already carries the object. */
    const resolveActiveState = (key: unknown) => key

    /** Histoire stored the control's option LABEL and resolved it back; a scene prop already carries the object. */
    const resolveHoverState = (key: unknown) => key

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = { bgColor: 'primary' }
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

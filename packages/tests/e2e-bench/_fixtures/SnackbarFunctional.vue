<template>
    <div style="padding: 16px; position: relative; min-height: 120px;">
        <origam-btn text="Show" @click="functionalOpen = true"/>
        <origam-snackbar
                v-model="functionalOpen"
                :text="state.text"
                :timeout="state.timeout"
                :multi-line="state.multiLine"
                :vertical="state.vertical"
                :timer="state.timer"
                :tag="state.tag"
        />
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Functional" (#1727, lot L4)
     *
     * @description
     * Ported from variant #2 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref, reactive, useAttrs, onBeforeUpdate } from 'vue'

    defineSlots<Record<string, never>>()

    const functionalOpen = ref(false)

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = {
					text: 'Functional snackbar',
					timeout: 5000,
					multiLine: false,
					vertical: false,
					timer: false
				}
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

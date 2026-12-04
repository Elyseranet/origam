<template>
    <div style="padding: 16px; position: relative; min-height: 120px;">
        <origam-btn text="Show" @click="designOpen = true"/>
        <origam-snackbar
                v-model="designOpen"
                :color="state.color"
                :padding="state.padding"
                :margin="state.margin"
                :bg-color="state.bgColor"
                :status="state.status"
                :status-icon-position="state.statusIconPosition"
                :rounded="state.rounded"
                :elevation="state.elevation"
                :border="state.border"
                :border-color="state.borderColor"
                :border-style="state.borderStyle"
                :location="state.location"
                :position="state.position"
                :timeout="state.timeout"
                :text="state.text"
        />
    </div>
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
    import { ref, reactive, useAttrs, onBeforeUpdate } from 'vue'

    defineSlots<Record<string, never>>()

    const designOpen = ref(false)

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = {
					text: 'Snackbar message',
					bgColor: 'primary',
					color: 'white',
					timeout: -1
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

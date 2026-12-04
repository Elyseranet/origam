<template>
    <div style="padding: 16px;">
        <origam-dialog
                v-model="functionalOpen"
                :title="state.title"
                :fullscreen="state.fullscreen"
                :retain-focus="state.retainFocus"
                :persistent="state.persistent"
                :disabled="state.disabled"
                :close-label="state.closeLabel"
        >
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open (Functional)"/>
            </template>
            <template #content>
                <div style="padding: 0 16px;">
                    <p v-for="n in 8" :key="n">Line {{ n }} of content.</p>
                </div>
            </template>
            <template #footer>
                <div style="padding: 8px 16px; text-align: right;">
                    <origam-btn text="Close" @click="functionalOpen = false"/>
                </div>
            </template>
        </origam-dialog>
    </div>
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
    import { ref, reactive, useAttrs, onBeforeUpdate } from 'vue'

    defineSlots<Record<string, never>>()

    const functionalOpen     = ref(false)

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = {
					title: 'Functional dialog',
					fullscreen: false,
					retainFocus: true,
					persistent: false,
					disabled: false,
					closeLabel: 'origam.close'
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

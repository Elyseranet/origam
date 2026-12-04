<template>
    <div class="tooltip-story-host">
        <origam-tooltip
                :color="state.color"
                :bg-color="state.bgColor"
                :location="state.location"
                :origin="state.origin"
                :offset="state.offset"
                :viewport-margin="state.viewportMargin"
                :width="state.width"
                :height="state.height"
                :min-width="state.minWidth"
                :max-width="state.maxWidth"
                :min-height="state.minHeight"
                :max-height="state.maxHeight"
                :text="state.text"
                :font-size="state.fontSize"
                :font-weight="state.fontWeight"
                :line-height="state.lineHeight"
                open-on-hover
        >
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Hover me"/>
            </template>
        </origam-tooltip>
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
    import { reactive, useAttrs, onBeforeUpdate } from 'vue'

    defineSlots<Record<string, never>>()

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = {
					text: 'Tooltip text',
					location: 'right',
					color: undefined,
					bgColor: undefined,
					offset: 10,
					fontSize: undefined,
					fontWeight: undefined,
					lineHeight: undefined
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

<style scoped>
	.tooltip-story-host {
		padding: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>

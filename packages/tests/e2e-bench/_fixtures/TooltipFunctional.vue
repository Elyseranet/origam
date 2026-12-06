<template>
    <div class="tooltip-story-host">
        <origam-tooltip
                :text="state.text"
                :open-on-hover="state.openOnHover"
                :open-on-click="state.openOnClick"
                :open-on-context-menu="state.openOnContextMenu"
                :open-on-focus="state.openOnFocus"
                :close-on-content-click="state.closeOnContentClick"
                :close-on-back="state.closeOnBack"
                :open-delay="state.openDelay"
                :close-delay="state.closeDelay"
                :eager="state.eager"
                :disabled="state.disabled"
                :scroll-strategy="state.scrollStrategy"
                :location-strategy="state.locationStrategy"
                :scrim="state.scrim"
                :persistent="state.persistent"
        >
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Interact with me"/>
            </template>
        </origam-tooltip>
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
					openOnHover: true,
					openOnClick: false,
					openOnContextMenu: false,
					openOnFocus: false,
					closeOnContentClick: false,
					closeOnBack: false,
					openDelay: undefined,
					closeDelay: undefined,
					eager: true,
					disabled: false,
					scrollStrategy: 'reposition',
					locationStrategy: 'connected',
					scrim: false,
					persistent: true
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

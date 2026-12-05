<template>
    <div style="height: 360px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
        <origam-app :full-height="false">
            <origam-app-bar title="My App">
                <template #prepend>
                    <origam-btn
                            :icon="MDI_ICONS.MENU"
                            aria-label="Toggle"
                            @click="state.open = !state.open"
                    />
                </template>
            </origam-app-bar>
            <origam-drawer
                    :model-value="state.open"
                    :permanent="state.permanent"
                    :temporary="state.temporary"
                    :rail="state.rail"
                    :rail-width="state.railWidth"
                    :floating="state.floating"
                    :scrim="state.scrim"
                    :expand-on-hover="state.expandOnHover"
                    :touchless="state.touchless"
                    :sticky="state.sticky"
                    :disable-resize-watcher="state.disableResizeWatcher"
                    :disable-route-watcher="state.disableRouteWatcher"
                    :width="state.width"
                    :location="state.location"
                    :push="state.push"
                    :clipped="state.clipped"
                    :attach="state.attach"
                    :tag="state.tag"
                    @update:model-value="(v: boolean) => state.open = v"
            >
                <div style="padding: 16px;">Drawer content</div>
            </origam-drawer>
            <origam-main>
                <p style="padding: 16px;">Main content</p>
            </origam-main>
        </origam-app>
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
    import { reactive, useAttrs, onBeforeUpdate } from 'vue'
    import { MDI_ICONS } from 'origam/enums'

    defineSlots<Record<string, never>>()

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = {
					open: true,
					permanent: true,
					temporary: false,
					rail: false,
					railWidth: 56,
					floating: false,
					scrim: true,
					expandOnHover: false,
					touchless: false,
					sticky: false,
					disableResizeWatcher: false,
					disableRouteWatcher: false,
					width: 256,
					location: 'left',
					push: null,
					clipped: null,
					attach: null,
					tag: undefined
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
	.story-attach-target {
		position: relative;
		flex: 1 1 auto;
		min-height: 80px;
		padding: 12px;
		border: 1px dashed var(--origam-color__border---subtle, rgba(0, 0, 0, 0.2));
		border-radius: 8px;
		font: 0.8125rem/1.4 system-ui, sans-serif;
		color: var(--origam-color__text---secondary, rgba(0, 0, 0, 0.55));
	}
</style>

<template>
    <div class="story-bottom-nav-shell">
        <origam-bottom-nav
                :model-value="true"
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
                :width="state.width"
                :height="state.height"
                :position="state.position"
                :items="navItems"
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
    import { reactive, useAttrs, onBeforeUpdate } from 'vue'
    import { MDI_ICONS } from 'origam/enums'
    import type { IBottomNavProps } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const navItems: Array<IBottomNavProps['items'][number]> = [
            { text: 'Home',    prependIcon: MDI_ICONS.HOME,    value: 'home'    },
            { text: 'Search',  prependIcon: MDI_ICONS.MAGNIFY, value: 'search'  },
            { text: 'Profile', prependIcon: MDI_ICONS.ACCOUNT, value: 'profile' },
        ]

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

<style scoped>
	.story-bottom-nav-shell {
		position: relative;
		width: 100%;
		height: 80px;
		overflow: hidden;
	}

	.story-bottom-nav-layout-shell {
		position: relative;
		width: 100%;
		height: 240px;
		overflow: hidden;
		border: 1px dashed var(--origam-color__border---default, #ccc);
	}

	.story-bottom-nav-layout-hint {
		padding: 12px;
	}
</style>

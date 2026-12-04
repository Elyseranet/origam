<template>
    <div style="padding: 48px; display: flex; justify-content: center;">
        <origam-menu
                :open-on-click="state.openOnClick"
                :open-on-hover="state.openOnHover"
                :open-on-focus="state.openOnFocus"
                :open-on-context-menu="state.openOnContextMenu"
                :close-on-content-click="state.closeOnContentClick"
                :close-on-back="state.closeOnBack"
                :disabled="state.disabled"
                :persistent="state.persistent"
                :eager="state.eager"
                :nav="state.nav"
                :slim="state.slim"
                :title="state.title"
                :lines="state.lines"
                :location-strategy="state.locationStrategy"
                :scroll-strategy="state.scrollStrategy"
                :z-index="state.zIndex"
                :items="defaultItems"
        >
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Functional menu"/>
            </template>
        </origam-menu>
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

    const defaultItems = [
            { title: 'Edit', prependIcon: 'mdi-pencil' },
            { title: 'Duplicate', prependIcon: 'mdi-content-copy' },
            { title: 'Delete', prependIcon: 'mdi-delete' }
        ]

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = {
					openOnClick: true,
					openOnHover: false,
					openOnFocus: false,
					openOnContextMenu: false,
					closeOnContentClick: true,
					closeOnBack: true,
					disabled: false,
					persistent: false,
					eager: false,
					nav: false,
					slim: false,
					title: undefined,
					lines: undefined,
					locationStrategy: 'connected',
					scrollStrategy: 'reposition',
					zIndex: undefined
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

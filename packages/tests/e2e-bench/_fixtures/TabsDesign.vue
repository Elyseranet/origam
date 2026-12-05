<template>
    <origam-tabs
            v-model="designValue"
            :variant="state.variant"
            :color="state.color"
            :bg-color="state.bgColor"
            :rounded="state.rounded"
            :density="state.density"
            :direction="state.direction"
    >
        <origam-tab :value="0" :font-size="state.fontSize" :font-weight="state.fontWeight" :letter-spacing="state.letterSpacing" :line-height="state.lineHeight">Profile</origam-tab>
        <origam-tab :value="1" :font-size="state.fontSize" :font-weight="state.fontWeight" :letter-spacing="state.letterSpacing">Settings</origam-tab>
        <origam-tab :value="2" :font-size="state.fontSize" :font-weight="state.fontWeight" :letter-spacing="state.letterSpacing">Billing</origam-tab>
    </origam-tabs>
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
    import { DIRECTION, TAB_VARIANT } from 'origam/enums'

    defineSlots<Record<string, never>>()

    const designValue = ref<number>(0)

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = { variant: TAB_VARIANT.DEFAULT, color: undefined, bgColor: undefined, rounded: undefined, density: undefined, direction: DIRECTION.HORIZONTAL, fontSize: undefined, fontWeight: undefined, letterSpacing: undefined, lineHeight: undefined }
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
	.story-status {
		font: 0.875rem/1.4 system-ui, sans-serif;
		color: var(--origam-color__text---secondary, rgba(0, 0, 0, 0.66));
		padding: 8px 0;
	}

	.story-badge {
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}

	.story-badge em {
		font-style: normal;
		font-size: 0.75rem;
		padding: 2px 6px;
		border-radius: 9999px;
		background: var(--origam-color__action--primary---bg, #1976d2);
		color: var(--origam-color__action--primary---fg, white);
	}
</style>

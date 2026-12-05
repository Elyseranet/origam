<template>
    <div style="height: 320px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
        <origam-app :full-height="false">
            <origam-app-bar title="Watch update:modelValue">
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
                    temporary
                    @update:model-value="(v: boolean) => { state.open = v; logEvent('update:modelValue', v) }"
            >
                <div style="padding: 16px;">
                    <p>Drawer open.</p>
                    <origam-btn text="Close" @click="state.open = false"/>
                </div>
            </origam-drawer>
            <origam-main>
                <p style="padding: 16px;">Click the menu icon to toggle the drawer and watch the event log.</p>
            </origam-main>
        </origam-app>
    </div>
    <ol data-cy="fixture-events"><li v-for="(event, index) in events" :key="index" :data-payload="event.payload">{{ event.name }}</li></ol>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Events - update:modelValue" (#1727, lot L4)
     *
     * @description
     * Ported from variant #3 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref, reactive, useAttrs, onBeforeUpdate } from 'vue'
    import { MDI_ICONS } from 'origam/enums'

    defineSlots<Record<string, never>>()

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = { open: false }
    const attrs = useAttrs()
    const state = reactive<Record<string, any>>({ ...INIT, ...attrs })
    // `attrs` is not reactive: copy what `setProps` CHANGED into `state` before each update, so a slot function reading it in
    // a child's render re-runs, and a value the Variant itself wrote (a click handler) is not overwritten by an unchanged prop.
    let seen: Record<string, unknown> = { ...attrs }
    onBeforeUpdate(() => {
        for (const key of Object.keys(attrs)) if (attrs[key] !== seen[key]) state[key] = attrs[key]
        seen = { ...attrs }
    })

    /** Histoire's Events panel: an in-fixture log, read by the spec at `[data-cy="fixture-events"]`. */
    const events = ref<{ name: string, payload: string }[]>([])
    const logEvent = (name: string, payload?: unknown) => {
        events.value.unshift({ name, payload: payload === undefined ? '' : JSON.stringify(payload, (_k, v) => (typeof v === 'object' && v && 'nodeType' in v ? '[node]' : v)) ?? '' })
    }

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

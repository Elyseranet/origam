<template>
    <div class="story-shell">
        <div class="story-row">
            <origam-btn
                    text="Notify"
                    @click="functionalNotify(state)"
            />
            <origam-btn
                    text="Dismiss all"
                    @click="functionalDismissAll(state.id)"
            />
        </div>
        <origam-snackbar-group
                :id="state.id"
                :location="state.location"
                :max="state.max"
                :default-duration="state.defaultDuration"
                :spacing="state.spacing"
                :direction="state.direction || undefined"
                :tag="state.tag"
                :attach="state.attach"
        />
    </div>
    <ol data-cy="fixture-events"><li v-for="(event, index) in events" :key="index" :data-payload="event.payload">{{ event.name }}</li></ol>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Functional" (#1727, lot L4)
     *
     * @description
     * Ported from variant #0 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref, reactive, useAttrs, onBeforeUpdate } from 'vue'
    import { useSnackbarGroup } from 'origam/composables'
    import type { ISnackbarGroupProps } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const functionalNotify = (state: Partial<ISnackbarGroupProps> & IFunctionalState) => {
            const stack = useSnackbarGroup({ id: state.id ?? 'functional' })
    
            stack.notify({
                title: 'Notification',
                message: `A ${state.intent} toast from Functional.`,
                intent: state.intent,
                dismissible: state.dismissible
            })
    
            logEvent('notify', { intent: state.intent, dismissible: state.dismissible })
        }

    const functionalDismissAll = (id: string | undefined) => {
            const stack = useSnackbarGroup({ id: id ?? 'functional' })
    
            stack.dismissAll()
        }

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = {
					id: 'functional',
					location: 'bottom-right',
					max: 5,
					defaultDuration: 5000,
					spacing: '12px',
					direction: undefined,
					tag: 'div',
					attach: undefined,
					intent: 'info',
					dismissible: true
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

    /** Histoire's Events panel: an in-fixture log, read by the spec at `[data-cy="fixture-events"]`. */
    const events = ref<{ name: string, payload: string }[]>([])
    const logEvent = (name: string, payload?: unknown) => {
        events.value.unshift({ name, payload: payload === undefined ? '' : JSON.stringify(payload, (_k, v) => (typeof v === 'object' && v && 'nodeType' in v ? '[node]' : v)) ?? '' })
    }

    defineExpose({})
</script>

<style scoped>
	.story-shell {
		display: flex;
		flex-direction: column;
		gap: 16px;
		align-items: stretch;
		padding: 16px;
	}

	.story-row {
		display: flex;
		gap: 12px;
		align-items: center;
		flex-wrap: wrap;
	}

	.story-attach-target {
		position: relative;
		min-height: 120px;
		padding: 12px;
		border: 1px dashed var(--origam-color__border---subtle, rgba(0, 0, 0, 0.2));
		border-radius: 8px;
		font: 0.8125rem/1.4 system-ui, sans-serif;
		color: var(--origam-color__text---secondary, rgba(0, 0, 0, 0.55));
	}
</style>

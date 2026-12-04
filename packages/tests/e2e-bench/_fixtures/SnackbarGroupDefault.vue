<template>
    <div class="story-shell">
        <div class="story-row">
            <origam-btn
                    text="Notify"
                    @click="playgroundNotify(state)"
            />
            <origam-btn
                    text="Dismiss all"
                    @click="playgroundDismissAll(state.id)"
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
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Default" (#1727, lot L4)
     *
     * @description
     * Ported from variant #2 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { reactive, useAttrs, onBeforeUpdate } from 'vue'
    import { useSnackbarGroup } from 'origam/composables'
    import type { ISnackbarGroupProps } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const playgroundNotify = (state: Partial<ISnackbarGroupProps> & IPlaygroundState) => {
            const stack = useSnackbarGroup({ id: state.id ?? 'playground' })
    
            stack.notify({
                title: 'Notification',
                message: `A ${state.intent} toast from Default.`,
                intent: state.intent,
                dismissible: state.dismissible
            })
        }

    const playgroundDismissAll = (id: string | undefined) => {
            const stack = useSnackbarGroup({ id: id ?? 'playground' })
    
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
					id: 'playground',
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

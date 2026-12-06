<template>
    <div class="story-shell">
        <div class="story-row">
            <origam-btn
                    text="Notify (attach to local target)"
                    @click="attachNotify()"
            />
        </div>
        <div
                id="snackbar-group-attach-target"
                class="story-attach-target"
                data-cy="snackbar-group-attach-target"
        >
            local teleport target (#snackbar-group-attach-target)
        </div>
        <origam-snackbar-group
                v-if="attachTargetMounted"
                id="attach-demo"
                attach="#snackbar-group-attach-target"
                data-cy="snackbar-group-attached"
                location="bottom-right"
        />
    </div>
    <ol data-cy="fixture-events"><li v-for="(event, index) in events" :key="index" :data-payload="event.payload">{{ event.name }}</li></ol>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Prop - attach" (#1727, lot L4)
     *
     * @description
     * Ported from variant #1 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref, onMounted } from 'vue'
    import { useSnackbarGroup } from 'origam/composables'

    defineSlots<Record<string, never>>()

    const attachTargetMounted = ref<boolean>(false)

    onMounted(() => {
            attachTargetMounted.value = true
        })

    const attachNotify = () => {
            const stack = useSnackbarGroup({ id: 'attach-demo' })
    
            stack.notify({
                title: 'Attached',
                message: 'This stack teleports into the local target below, not document.body.',
                intent: 'info'
            })
    
            logEvent('notify', { id: 'attach-demo' })
        }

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

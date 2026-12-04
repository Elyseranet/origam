<template>
    <div class="story-shell">
        <origam-btn
                text="Open palette"
                @click="openEmitSelect = true"
        />
        <div class="story-status">
            select fired: <strong>{{ selectCount }}</strong> times • last:
            <strong>{{ lastSelectedLabel || '—' }}</strong>
        </div>
        <origam-command-palette
                v-model="openEmitSelect"
                :commands="GROUPS_FIXTURE"
                @select="onEmitSelect"
        />
    </div>
    <ol data-cy="fixture-events"><li v-for="(event, index) in events" :key="index" :data-payload="event.payload">{{ event.name }}</li></ol>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Events - select" (#1727, lot L4)
     *
     * @description
     * Ported from variant #1 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'
    import type { ICommand } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const lastSelectedLabel = ref<string>('')

    const selectCount = ref<number>(0)

    const openEmitSelect = ref<boolean>(false)

    const GROUPS_FIXTURE: ReadonlyArray<ICommand> = [
            { id: 'nav-home', label: 'Home', group: 'Navigation', perform: () => undefined },
            { id: 'nav-inbox', label: 'Inbox', group: 'Navigation', perform: () => undefined },
            { id: 'nav-projects', label: 'Projects', group: 'Navigation', perform: () => undefined },
            { id: 'settings-theme', label: 'Set theme', group: 'Settings', perform: () => undefined },
            { id: 'settings-language', label: 'Set language', group: 'Settings', perform: () => undefined },
            { id: 'action-create', label: 'Create item', group: 'Actions', perform: () => undefined },
            { id: 'action-delete', label: 'Delete item', group: 'Actions', perform: () => undefined }
        ]

    const onEmitSelect = (cmd: ICommand) => {
            selectCount.value += 1
            lastSelectedLabel.value = cmd.label
            logEvent('select', cmd.id)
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

	.story-status {
		font: 0.875rem/1.4 system-ui, sans-serif;
		color: var(--origam-color__text---secondary, rgba(0, 0, 0, 0.66));
	}

	.story-attach-target {
		position: relative;
		min-height: 80px;
		padding: 12px;
		border: 1px dashed var(--origam-color__border---subtle, rgba(0, 0, 0, 0.2));
		border-radius: 8px;
		font: 0.8125rem/1.4 system-ui, sans-serif;
		color: var(--origam-color__text---secondary, rgba(0, 0, 0, 0.55));
	}

	.slot-avatar {
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background-color: var(--origam-color__action--primary---bgSubtle, rgba(0, 0, 0, 0.06));
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-weight: 600;
		font-size: 0.75rem;
		color: var(--origam-color__action--primary---fg, #1976d2);
		flex: 0 0 auto;
	}

	.slot-text {
		flex: 1 1 auto;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.slot-description {
		display: block;
		font-size: 0.75rem;
		opacity: 0.7;
	}

	.slot-enter-hint {
		font-size: 0.625rem;
		opacity: 0.6;
	}

	.slot-footer-text {
		font-size: 0.75rem;
		opacity: 0.7;
	}
</style>

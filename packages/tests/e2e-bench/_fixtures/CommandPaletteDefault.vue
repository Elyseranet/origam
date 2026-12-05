<template>
    <div class="story-shell">
        <origam-btn
                text="Open palette"
                @click="state.modelValue = true"
        />
        <div class="story-status">
            Last selected: <strong>{{ lastSelectedLabel || '—' }}</strong> • Query events:
            <strong>{{ queryCount }}</strong>
        </div>
        <origam-command-palette
                v-bind="state"
                :commands="PLAYGROUND_COMMANDS"
                @select="onPlaygroundSelect"
                @query="onPlaygroundQuery"
        />
    </div>
    <ol data-cy="fixture-events"><li v-for="(event, index) in events" :key="index" :data-payload="event.payload">{{ event.name }}</li></ol>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Default" (#1727, lot L4)
     *
     * @description
     * Ported from variant #12 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref, reactive, useAttrs, onBeforeUpdate } from 'vue'
    import { MDI_ICONS } from 'origam/enums'
    import type { ICommand } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const lastSelectedLabel = ref<string>('')

    const queryCount = ref<number>(0)

    const lastQuery = ref<string>('')

    const PLAYGROUND_COMMANDS: ReadonlyArray<ICommand> = [
            { id: 'new', label: 'New document', icon: MDI_ICONS.FILE_PLUS, kbd: ['meta', 'n'], group: 'Actions', perform: () => logEvent('cmd', 'new') },
            { id: 'open', label: 'Open file', icon: MDI_ICONS.FOLDER_OPEN, kbd: ['meta', 'o'], group: 'Actions', perform: () => logEvent('cmd', 'open') },
            { id: 'save', label: 'Save', icon: MDI_ICONS.CONTENT_SAVE, kbd: ['meta', 's'], group: 'Actions', perform: () => logEvent('cmd', 'save') },
            { id: 'settings', label: 'Settings', description: 'App preferences', icon: MDI_ICONS.COG, kbd: ['meta', ','], group: 'Navigation', keywords: ['preferences', 'config'], perform: () => logEvent('cmd', 'settings') },
            { id: 'profile', label: 'Profile', icon: MDI_ICONS.ACCOUNT, group: 'Navigation', perform: () => logEvent('cmd', 'profile') },
            { id: 'theme', label: 'Toggle theme', description: 'Switch between light and dark', icon: MDI_ICONS.WEATHER_NIGHT, kbd: ['meta', 'shift', 't'], group: 'Settings', keywords: ['dark', 'light'], perform: () => logEvent('cmd', 'theme') }
        ]

    const onPlaygroundSelect = (cmd: ICommand) => {
            lastSelectedLabel.value = cmd.label
            logEvent('select', cmd.id)
        }

    const onPlaygroundQuery = (q: string) => {
            queryCount.value += 1
            lastQuery.value = q
            logEvent('query', q)
        }

    /*********************************************************
     * State
     *
     * @description
     * The Variant's init-state, overridable by the scene's props: `setProps`
     * on the instance plays the part of a Histoire `Hst*` control.
     ********************************************************/
    const INIT = {
					modelValue: false,
					placeholder: 'Type a command…',
					emptyText: 'No results',
					maxHeight: 480,
					width: 640,
					loading: false,
					searchIcon: 'mdi:mdi-magnify',
					loadingIcon: 'mdi:mdi-loading',
					filter: true,
					closeOnSelect: true,
					closeOnEscape: true,
					closeOnBackdrop: true,
					attach: undefined,
					fontSize: undefined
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

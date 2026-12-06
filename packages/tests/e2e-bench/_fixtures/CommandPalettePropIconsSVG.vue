<template>
    <div class="story-shell">
        <origam-btn
                text="Open with SVG icons"
                @click="openPropIcons = true"
        />
        <origam-command-palette
                v-model="openPropIcons"
                :commands="GROUPS_FIXTURE"
                :loading-icon="SVG_LOADING_PATH"
                :search-icon="SVG_SEARCH_PATH"
                loading
        />
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Prop - icons (SVG)" (#1727, lot L4)
     *
     * @description
     * Ported from variant #6 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'
    import type { ICommand } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const openPropIcons = ref<boolean>(false)

    const SVG_SEARCH_PATH = 'M12 2L15 9L22 9.5L17 14.5L18.5 22L12 18L5.5 22L7 14.5L2 9.5L9 9Z'

    const SVG_LOADING_PATH = 'M12 2A10 10 0 1 0 22 12H19A7 7 0 1 1 12 5Z'

    const GROUPS_FIXTURE: ReadonlyArray<ICommand> = [
            { id: 'nav-home', label: 'Home', group: 'Navigation', perform: () => undefined },
            { id: 'nav-inbox', label: 'Inbox', group: 'Navigation', perform: () => undefined },
            { id: 'nav-projects', label: 'Projects', group: 'Navigation', perform: () => undefined },
            { id: 'settings-theme', label: 'Set theme', group: 'Settings', perform: () => undefined },
            { id: 'settings-language', label: 'Set language', group: 'Settings', perform: () => undefined },
            { id: 'action-create', label: 'Create item', group: 'Actions', perform: () => undefined },
            { id: 'action-delete', label: 'Delete item', group: 'Actions', perform: () => undefined }
        ]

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

<template>
    <div class="story-shell">
        <origam-btn
                text="Open (attach to local target)"
                @click="openAttachTarget = true"
        />
        <div
                id="command-palette-attach-target"
                class="story-attach-target"
                data-cy="command-palette-attach-target"
        >
            local teleport target (#command-palette-attach-target)
        </div>
        <origam-command-palette
                v-if="attachTargetMounted"
                v-model="openAttachTarget"
                :commands="GROUPS_FIXTURE"
                attach="#command-palette-attach-target"
                data-cy="command-palette-attached"
        />
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Prop - attach" (#1727, lot L4)
     *
     * @description
     * Ported from variant #10 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref, onMounted } from 'vue'
    import type { ICommand } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const openAttachTarget = ref<boolean>(false)

    const attachTargetMounted = ref<boolean>(false)

    onMounted(() => {
            attachTargetMounted.value = true
        })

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

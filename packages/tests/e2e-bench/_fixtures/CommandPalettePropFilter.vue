<template>
    <div class="story-shell">
        <origam-btn
                text="Open palette"
                @click="openFilterExternal = true"
        />
        <div class="story-status">
            filter: <strong>{{ filterFuzzy ? 'true (built-in fuzzy match)' : 'false (externally ranked, shown as given)' }}</strong>
        </div>
        <origam-btn
                text="Toggle built-in fuzzy match"
                @click="filterFuzzy = !filterFuzzy"
        />
        <origam-command-palette
                v-model="openFilterExternal"
                :commands="EXTERNAL_HITS"
                :filter="filterFuzzy"
        />
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Prop - filter" (#1727, lot L4)
     *
     * @description
     * Ported from variant #11 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'
    import type { ICommand } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const openFilterExternal = ref<boolean>(false)

    const filterFuzzy = ref<boolean>(false)

    const EXTERNAL_HITS: ReadonlyArray<ICommand> = [
            { id: 'hit-install', label: 'Install', description: 'Matched in the page body', perform: () => undefined },
            { id: 'hit-deploy', label: 'Deployment guide', description: 'Matched in the page body', perform: () => undefined },
            { id: 'hit-config', label: 'Configuration', description: 'Matched in the page body', perform: () => undefined }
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

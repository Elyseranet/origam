<template>
    <origam-tabs v-model="slotDefaultValue">
        <origam-tab :value="'inbox'">
            <template #default>
                <span class="story-badge">Inbox <em>42</em></span>
            </template>
        </origam-tab>
        <origam-tab :value="'archive'">Archive</origam-tab>
        <origam-tab :value="'spam'">Spam</origam-tab>
    </origam-tabs>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Default" (#1727, lot L4)
     *
     * @description
     * Ported from variant #4 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const slotDefaultValue = ref<string>('inbox')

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

<template>
    <div style="height: 280px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
        <origam-app :full-height="false">
            <origam-drawer permanent>
                <div style="padding: 16px; display: flex; flex-direction: column; gap: 6px;">
                    <span>Inbox</span>
                    <span>Sent</span>
                    <span>Drafts</span>
                    <span>Archive</span>
                </div>
            </origam-drawer>
            <origam-main>
                <p style="padding: 16px;">Default slot — drawer body content.</p>
            </origam-main>
        </origam-app>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Default" (#1727, lot L4)
     *
     * @description
     * Ported from variant #5 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/


    defineSlots<Record<string, never>>()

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

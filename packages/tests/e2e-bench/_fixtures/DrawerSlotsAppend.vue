<template>
    <div style="height: 280px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
        <origam-app :full-height="false">
            <origam-drawer permanent>
                <div style="padding: 16px;">Default content.</div>
                <template #append>
                    <div style="padding: 16px; border-top: 1px solid var(--origam-color__border---subtle, #ddd); font-size: 0.75rem; color: var(--origam-color__text---secondary);">
                        v1.0.0
                    </div>
                </template>
            </origam-drawer>
            <origam-main>
                <p style="padding: 16px;">Append slot — typically used for version info, sign-out, etc.</p>
            </origam-main>
        </origam-app>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Append" (#1727, lot L4)
     *
     * @description
     * Ported from variant #7 of the story, markup unchanged: a scoped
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

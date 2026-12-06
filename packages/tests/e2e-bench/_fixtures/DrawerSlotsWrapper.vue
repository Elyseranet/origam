<template>
    <div style="height: 280px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
        <origam-app :full-height="false">
            <origam-drawer permanent>
                <template #wrapper>
                    <div style="padding: 24px; background: var(--origam-color__action--primary---bgSubtle, #f5f3ff); height: 100%;">
                        <p style="font-weight: 700;">Custom wrapper</p>
                        <p style="font-size: 0.875rem;">Replaces the drawer's default __prepend / __content / __append flex skeleton.</p>
                    </div>
                </template>
            </origam-drawer>
            <origam-main>
                <p style="padding: 16px;">Wrapper slot — full control over the drawer's inner layout.</p>
            </origam-main>
        </origam-app>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Wrapper" (#1727, lot L4)
     *
     * @description
     * Ported from variant #8 of the story, markup unchanged: a scoped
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

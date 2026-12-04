<template>
    <div style="height: 280px; border: 1px solid var(--origam-color__border---subtle, #ccc); display: flex; flex-direction: column; gap: 8px; padding: 8px;">
        <origam-btn
                text="Toggle (attach to local target)"
                @click="attachOpen = !attachOpen"
        />
        <div
                id="drawer-attach-target"
                class="story-attach-target"
                data-cy="drawer-attach-target"
        >
            local teleport target (#drawer-attach-target) — NOT an OrigamLayout wrapper
        </div>
        <origam-drawer
                v-if="attachTargetMounted"
                :model-value="attachOpen"
                attach="#drawer-attach-target"
                data-cy="drawer-attached"
                permanent
                @update:model-value="(v: boolean) => (attachOpen = v)"
        >
            <div style="padding: 16px;">Teleported into the local target, not document.body.</div>
        </origam-drawer>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Prop - attach" (#1727, lot L4)
     *
     * @description
     * Ported from variant #9 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref, onMounted } from 'vue'

    defineSlots<Record<string, never>>()

    const attachOpen = ref<boolean>(true)

    const attachTargetMounted = ref<boolean>(false)

    onMounted(() => {
            attachTargetMounted.value = true
        })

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

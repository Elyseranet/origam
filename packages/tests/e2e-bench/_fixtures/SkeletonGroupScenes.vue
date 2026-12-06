<template>
    <template v-if="variant === 'design'">
        <template v-for="state in [states['design']]" :key="state">
<origam-skeleton-group
						:animation="state.animation"
						style="width: 320px;"
						data-cy="skeleton-group-card"
				>
					<origam-skeleton variant="rectangular" height="120"/>
					<origam-skeleton variant="text" width="70%"/>
					<origam-skeleton variant="text"/>
					<origam-skeleton variant="text" width="50%"/>
					<origam-skeleton variant="pill"/>
				</origam-skeleton-group>
        </template>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<origam-skeleton-group
						:label="state.label"
						style="width: 320px;"
						data-cy="skeleton-group-announce"
				>
					<origam-skeleton variant="circular"/>
					<origam-skeleton variant="text"/>
					<origam-skeleton variant="text" width="60%"/>
				</origam-skeleton-group>
        </template>
    </template>
    <template v-if="variant === 'slots-default'">
<origam-skeleton-group style="width: 320px;" data-cy="skeleton-group-slot">
				<origam-skeleton variant="text"/>
				<origam-skeleton variant="text" width="40%"/>
			</origam-skeleton-group>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<origam-skeleton-group
						v-bind="state"
						style="width: 320px;"
				>
					<origam-skeleton variant="text"/>
					<origam-skeleton variant="text" width="60%"/>
				</origam-skeleton-group>
        </template>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'

    import type { ISkeletonGroupProps } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamSkeletonGroup.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'functional' | 'slots-default' | 'default' }>()
    defineSlots<Record<string, never>>()

    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "design": (() => useStoryInitState<Partial<ISkeletonGroupProps>>({ animation: 'pulse' }))(),
    "functional": (() => useStoryInitState<Partial<ISkeletonGroupProps>>({ label: 'origam.loading' }))(),
    "default": (() => useStoryInitState<ISkeletonGroupProps>({ animation: 'pulse', label: 'origam.loading' }))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

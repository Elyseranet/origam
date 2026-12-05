<template>
    <template v-if="variant === 'design'">
        <template v-for="state in [states['design']]" :key="state">
<origam-skeleton
						:variant="state.variant"
						:animation="state.animation"
						:bg-color="state.bgColor"
						:color="state.color"
						:size="state.size"
						:rounded="state.rounded"
						:width="state.width"
						:height="state.height"
						loading
				/>
        </template>
    </template>
    <template v-if="variant === 'design-shapes-primitives'">
<div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;" data-cy="skeleton-shapes">
				<origam-skeleton variant="text" width="160" animation="none" data-cy="skeleton-shape-text"/>
				<origam-skeleton variant="rectangular" width="120" height="60" animation="none" data-cy="skeleton-shape-rectangular"/>
				<origam-skeleton variant="circular" data-cy="skeleton-shape-circular"/>
				<origam-skeleton variant="circular" width="48" animation="none" data-cy="skeleton-shape-circular-sized"/>
				<origam-skeleton variant="pill" animation="none" data-cy="skeleton-shape-pill"/>
			</div>
    </template>
    <template v-if="variant === 'design-animations-one-group-each'">
<div style="display: grid; gap: 24px; width: 260px;" data-cy="skeleton-animations">
				<origam-skeleton-group animation="pulse" data-cy="skeleton-group-pulse">
					<origam-skeleton variant="text"/>
					<origam-skeleton variant="text"/>
					<origam-skeleton variant="text"/>
				</origam-skeleton-group>
				<origam-skeleton-group animation="wave" data-cy="skeleton-group-wave">
					<origam-skeleton variant="text"/>
					<origam-skeleton variant="text"/>
					<origam-skeleton variant="text"/>
				</origam-skeleton-group>
				<origam-skeleton-group animation="none" data-cy="skeleton-group-none">
					<origam-skeleton variant="text"/>
					<origam-skeleton variant="text"/>
					<origam-skeleton variant="text"/>
				</origam-skeleton-group>
			</div>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<origam-skeleton
						:label="state.label"
						:loading="state.loading"
						:variant="state.variant"
						:width="state.width"
				>
					<p>Content loaded</p>
				</origam-skeleton>
        </template>
    </template>
    <template v-if="variant === 'functional-host-state-origam-skeleton'">
<div style="display: grid; gap: 16px; width: 280px;" data-cy="skeleton-host">
				<div class="origam--skeleton" style="padding: 12px; border-radius: 8px;" data-cy="skeleton-host-div">
					A card title that is still loading
					<span>and a child that must disappear</span>
				</div>
				<button type="button" class="origam--skeleton" aria-busy="true" aria-disabled="true" style="padding: 8px 16px;" data-cy="skeleton-host-button">
					Save
				</button>
				<div class="origam--skeleton origam--skeleton-wave" style="padding: 12px; border-radius: 8px;" data-cy="skeleton-host-wave">
					Shimmer host
				</div>
				<div class="origam--skeleton origam--skeleton-none" style="padding: 12px; border-radius: 8px;" data-cy="skeleton-host-none">
					Static host
				</div>
				<input class="origam--skeleton" value="Not a valid host" aria-label="Not a valid host" data-cy="skeleton-host-input">
			</div>
    </template>
    <template v-if="variant === 'slots-default'">
<origam-skeleton :loading="false" variant="text" width="200">
				<span>Custom slot content visible when not loading</span>
			</origam-skeleton>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<origam-skeleton v-bind="state">
					<p>Content loaded</p>
				</origam-skeleton>
        </template>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'

    import type { ISkeletonProps } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamSkeleton.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'design-shapes-primitives' | 'design-animations-one-group-each' | 'functional' | 'functional-host-state-origam-skeleton' | 'slots-default' | 'default' }>()
    defineSlots<Record<string, never>>()


    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "design": (() => useStoryInitState<Partial<ISkeletonProps>>({ variant: 'rectangular', animation: 'pulse', width: '200', height: '80', bgColor: undefined, color: undefined, rounded: undefined, size: undefined }))(),
    "functional": (() => useStoryInitState<Partial<ISkeletonProps>>({ loading: true, variant: 'text', width: '200', label: 'origam.loading' }))(),
    "default": (() => useStoryInitState<ISkeletonProps>({ variant: 'text', width: '200', loading: true, animation: 'pulse', label: 'origam.loading' }))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

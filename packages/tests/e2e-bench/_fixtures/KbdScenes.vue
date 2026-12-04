<template>
    <template v-if="variant === 'design'">
        <template v-for="state in [states['design']]" :key="state">
<origam-kbd
						:variant="state.variant"
						:color="state.color"
						:bg-color="state.bgColor"
						:size="state.size"
						:rounded="state.rounded"
						:border="state.border"
						:elevation="state.elevation"
						:font-family="state.fontFamily"
						:font-size="state.fontSize"
						:font-weight="state.fontWeight"
						:combination="['⌘', 'S']"
				/>
        </template>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<origam-kbd
						:text="state.text"
						:combination="state.combination"
						:separator="state.separator"
				/>
        </template>
    </template>
    <template v-if="variant === 'slots-default'">
<origam-kbd>
				<origam-icon :icon="MDI_ICONS.APPLE_KEYBOARD_COMMAND" size="x-small"/>
			</origam-kbd>
    </template>
    <template v-if="variant === 'prop-border-vrt-matrix'">
<div style="display: flex; gap: 12px; flex-wrap: wrap; align-items: center;" data-cy="kbd-border-matrix">
				<origam-kbd text="K" data-cy="kbd-border-unset"/>
				<origam-kbd border="none" text="K" data-cy="kbd-border-none"/>
				<origam-kbd border text="K" data-cy="kbd-border-bool"/>
				<origam-kbd border="thin" text="K" data-cy="kbd-border-thin"/>
				<origam-kbd border="thick" text="K" data-cy="kbd-border-thick"/>
				<origam-kbd border="top" text="K" data-cy="kbd-border-top"/>
				<origam-kbd :border="4" text="K" data-cy="kbd-border-four"/>
			</div>
    </template>
    <template v-if="variant === 'prop-variant-preset-matrix'">
<div style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;" data-cy="kbd-preset-matrix">
				<div style="display: flex; gap: 12px; align-items: center;">
					<origam-kbd variant="outlined" text="K" data-cy="kbd-single-outlined"/>
					<origam-kbd variant="filled" text="K" data-cy="kbd-single-filled"/>
					<origam-kbd variant="tonal" text="K" data-cy="kbd-single-tonal"/>
				</div>
				<div style="display: flex; gap: 12px; align-items: center;">
					<origam-kbd variant="outlined" :combination="['Ctrl', 'S']" data-cy="kbd-combo-outlined"/>
					<origam-kbd variant="filled" :combination="['Ctrl', 'S']" data-cy="kbd-combo-filled"/>
					<origam-kbd variant="tonal" :combination="['Ctrl', 'S']" data-cy="kbd-combo-tonal"/>
				</div>
				<div style="display: flex; gap: 12px; align-items: center;">
					<origam-kbd variant="outlined" text="K" bg-color="primary" data-cy="kbd-override-single"/>
					<origam-kbd variant="tonal" :combination="['Ctrl', 'S']" bg-color="primary" data-cy="kbd-override-combo"/>
				</div>
			</div>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<origam-kbd v-bind="state"/>
        </template>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'
    import { MDI_ICONS } from 'origam/enums'
    import type { IKbdProps } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamKbd.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'functional' | 'slots-default' | 'prop-border-vrt-matrix' | 'prop-variant-preset-matrix' | 'default' }>()
    defineSlots<Record<string, never>>()

    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "design": (() => useStoryInitState<Partial<IKbdProps>>({ variant: 'outlined', color: undefined, bgColor: undefined, size: undefined, rounded: undefined, border: undefined, elevation: undefined, fontFamily: undefined, fontSize: undefined, fontWeight: undefined }))(),
    "functional": (() => useStoryInitState<Partial<IKbdProps>>({ text: '⌘', combination: undefined, separator: '+' }))(),
    "default": (() => useStoryInitState<IKbdProps>({ text: '⌘', variant: 'outlined', separator: '+' }))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

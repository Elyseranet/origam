<template>
    <template v-if="variant === 'design'">
        <template v-for="state in [states['design']]" :key="state">
<origam-toolbar
						:color="state.color"
						:bg-color="state.bgColor"
						:elevation="state.elevation"
						:flat="state.flat"
						:rounded="state.rounded"
						:density="state.density"
						:border="state.border"
						:border-color="state.borderColor"
						:border-style="state.borderStyle"
						:width="state.width"
						:height="state.height"
						:padding="state.padding"
						:margin="state.margin"
						:position="state.position"
						:title="state.title"
						:font-size="state.fontSize"
						:font-weight="state.fontWeight"
						:letter-spacing="state.letterSpacing"
						:line-height="state.lineHeight"
				/>
        </template>
    </template>
    <template v-if="variant === 'state'">
        <template v-for="state in [states['state']]" :key="state">
<origam-toolbar
						:bg-color="state.bgColor"
						:hover="resolveHoverState(state.hover)"
						:active="resolveActiveState(state.active)"
						title="Toolbar"
				/>
        </template>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<origam-toolbar
						:title="state.title"
						:collapse="state.collapse"
						:floating="state.floating"
						:model-value="state.modelValue"
						:tag="state.tag"
						:margin="state.margin"
						:padding="state.padding"
				/>
        </template>
    </template>
    <template v-if="variant === 'prop-color-bgcolor'">
<origam-toolbar title="Colored Toolbar" color="white" bg-color="primary" data-cy="toolbar-color"/>
    </template>
    <template v-if="variant === 'prop-elevation'">
<origam-toolbar title="Elevated Toolbar" :elevation="4" data-cy="toolbar-elevation"/>
    </template>
    <template v-if="variant === 'prop-rounded'">
<origam-toolbar title="Rounded Toolbar" rounded="lg" data-cy="toolbar-rounded"/>
    </template>
    <template v-if="variant === 'prop-density'">
<origam-toolbar title="Compact Toolbar" density="compact" data-cy="toolbar-density"/>
    </template>
    <template v-if="variant === 'prop-collapse-flat-floating'">
<origam-toolbar title="Modifiers" :collapse="true" :flat="true" data-cy="toolbar-modifiers"/>
    </template>
    <template v-if="variant === 'prop-border'">
<div style="display: flex; flex-direction: column; gap: 8px;">
				<origam-toolbar title="No border (default)" data-cy="toolbar-border-default"/>
				<origam-toolbar title="border=true" :border="true" data-cy="toolbar-border-true"/>
				<origam-toolbar title="border=bottom" border="bottom" data-cy="toolbar-border-bottom"/>
				<origam-toolbar title="border=top" border="top" data-cy="toolbar-border-top"/>
				<origam-toolbar title="border=right" border="right" data-cy="toolbar-border-right"/>
				<origam-toolbar title="border=left" border="left" data-cy="toolbar-border-left"/>
			</div>
    </template>
    <template v-if="variant === 'slots-default'">
<origam-toolbar title="With Default Slot">
				<span>Custom slot content</span>
			</origam-toolbar>
    </template>
    <template v-if="variant === 'slots-prepend'">
<origam-toolbar title="With Prepend" data-cy="toolbar-slot-prepend">
				<template #prepend>
					<origam-btn :icon="menuIcon" aria-label="Navigation menu"/>
				</template>
			</origam-toolbar>
    </template>
    <template v-if="variant === 'slots-append'">
<origam-toolbar title="With Append" data-cy="toolbar-slot-append">
				<template #append>
					<origam-btn :icon="accountIcon" aria-label="Account"/>
					<origam-btn :icon="moreIcon"    aria-label="More"/>
				</template>
			</origam-toolbar>
    </template>
    <template v-if="variant === 'slots-content'">
<origam-toolbar title="With Content" data-cy="toolbar-slot-content">
				<template #content>
					<span style="flex: 1;"/>
					<origam-btn text="Action" color="primary"/>
				</template>
			</origam-toolbar>
    </template>
    <template v-if="variant === 'slots-title'">
<origam-toolbar data-cy="toolbar-slot-title">
				<template #title>
					<span style="font-style: italic; font-weight: 600;">Custom title</span>
				</template>
			</origam-toolbar>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<origam-toolbar title="Basic Toolbar" data-cy="toolbar-basic" style="margin-bottom: 8px;"/>
				<origam-toolbar v-bind="state" data-cy="toolbar-playground"/>
        </template>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'
    import { MDI_ICONS } from 'origam/enums'
    import type { IActiveProps, IBgColorProps, IHoverProps, IToolbarProps } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamToolbar.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'state' | 'functional' | 'prop-color-bgcolor' | 'prop-elevation' | 'prop-rounded' | 'prop-density' | 'prop-collapse-flat-floating' | 'prop-border' | 'slots-default' | 'slots-prepend' | 'slots-append' | 'slots-content' | 'slots-title' | 'default' }>()
    defineSlots<Record<string, never>>()
    const menuIcon    = MDI_ICONS.MENU
    const accountIcon = MDI_ICONS.ACCOUNT
    const moreIcon    = MDI_ICONS.DOTS_VERTICAL

    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "design": (() => useStoryInitState<Partial<IToolbarProps>>({
					title: 'My App',
					bgColor: 'primary',
					color: 'white',
					padding: undefined,
					margin: undefined,
					fontSize: undefined,
					fontWeight: undefined,
					letterSpacing: undefined,
					lineHeight: undefined
				}))(),
    "state": (() => useStoryInitState<IHoverProps & IActiveProps & IBgColorProps>({ bgColor: 'primary' }))(),
    "functional": (() => useStoryInitState<Partial<IToolbarProps>>({ title: 'My App' }))(),
    "default": (() => useStoryInitState<IToolbarProps>({ title: 'My App', bgColor: 'primary', color: 'white' }))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

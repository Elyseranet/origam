<template>
    <template v-if="variant === 'design'">
        <template v-for="state in [states['design']]" :key="state">
<div style="height: 320px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
					<origam-app
							:bg-color="state.bgColor"
							:color="state.color"
							:full-height="true"
					>
						<origam-toolbar title="Design Preview"/>
						<origam-main>
							<div style="padding: 12px;">App content</div>
						</origam-main>
					</origam-app>
				</div>
        </template>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<div style="height: 320px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
					<origam-app
							:full-height="state.fullHeight"
							:overlaps="state.overlaps"
					>
						<origam-toolbar title="Functional Preview"/>
						<origam-main>
							<div style="padding: 12px;">fullHeight={{ state.fullHeight }}</div>
						</origam-main>
					</origam-app>
				</div>
        </template>
    </template>
    <template v-if="variant === 'prop-fullheight'">
<div style="height: 280px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
				<origam-app :full-height="true" data-cy="app-fullheight">
					<origam-toolbar title="Full Height App"/>
					<origam-main>
						<div style="padding: 12px;">fullHeight=true — fills the container height</div>
					</origam-main>
				</origam-app>
			</div>
    </template>
    <template v-if="variant === 'prop-drawer-with-drawer-child'">
<div style="height: 360px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
				<origam-app :full-height="true">
					<origam-toolbar title="App with Drawer">
						<template #prepend>
							<origam-btn :icon="menuIcon" aria-label="Open navigation" data-cy="app-drawer-toggle"/>
						</template>
					</origam-toolbar>
					<origam-drawer permanent data-cy="app-drawer-nav">
						<div style="padding: 12px;">Navigation items</div>
					</origam-drawer>
					<origam-main>
						<div style="padding: 12px;">Content area</div>
					</origam-main>
				</origam-app>
			</div>
    </template>
    <template v-if="variant === 'prop-app-bar-drawer-layout-order'">
<div style="height: 360px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
				<origam-app :full-height="true">
					<origam-app-bar
						:order="0"
						title="Admin"
						data-cy="layout-appbar-order"
					>
						<template #prepend>
							<origam-btn :icon="menuIcon" aria-label="Navigation menu"/>
						</template>
					</origam-app-bar>
					<origam-drawer :order="1" permanent width="240" data-cy="layout-drawer-order">
						<div style="padding: 12px;">Navigation</div>
					</origam-drawer>
					<origam-main data-cy="layout-main-order">
						<div style="padding: 12px;">AppBar must be full-width (top), Drawer below it (left).</div>
					</origam-main>
				</origam-app>
			</div>
    </template>
    <template v-if="variant === 'slots-default'">
<div style="height: 280px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
				<origam-app :full-height="true" data-cy="app-slot-default">
					<origam-toolbar title="Custom Slot"/>
					<origam-main>
						<div style="padding: 12px;">Content from the <strong>default slot</strong>.</div>
					</origam-main>
				</origam-app>
			</div>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<div style="height: 360px; border: 1px solid var(--origam-color__border---subtle, #ccc);">
					<origam-app v-bind="state" data-cy="app-playground">
						<origam-toolbar title="Playground App" data-cy="app-playground-toolbar"/>
						<origam-main data-cy="app-playground-main">
							<div style="padding: 12px;">Playground content</div>
						</origam-main>
					</origam-app>
				</div>
        </template>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'
    import { MDI_ICONS } from 'origam/enums'
    import type { IAppProps } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamApp.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'functional' | 'prop-fullheight' | 'prop-drawer-with-drawer-child' | 'prop-app-bar-drawer-layout-order' | 'slots-default' | 'default' }>()
    defineSlots<Record<string, never>>()
    const menuIcon = MDI_ICONS.MENU

    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "design": (() => useStoryInitState<Partial<IAppProps>>({ bgColor: 'surface', color: 'on-surface' }))(),
    "functional": (() => useStoryInitState<Partial<IAppProps>>({ fullHeight: true }))(),
    "default": (() => useStoryInitState<IAppProps>({ fullHeight: true }))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

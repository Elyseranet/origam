<template>
    <template v-if="variant === 'design'">
        <template v-for="state in [states['design']]" :key="state">
<div class="story-shell">
					<origam-watermark
							:text="state.text"
							:image="state.image"
							:color="state.color"
							:opacity="state.opacity"
							:font-size="state.fontSize"
							:font-family="state.fontFamily"
							:font-weight="state.fontWeight"
							:angle="state.angle"
							:gap="state.gap"
							class="story-watermark"
					>
						<div class="story-doc">
							<h3>Q1 2026 — Internal financial report</h3>
							<p>
								Revenue: <strong>€ 4.32 M</strong> (+18% YoY).
								Headcount: 42. Runway: 19 months.
							</p>
							<p>
								This block represents a confidential document
								preview. The diagonal overlay is repeated across
								the entire surface.
							</p>
						</div>
					</origam-watermark>
				</div>
        </template>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<div class="story-shell">
					<origam-watermark
							:text="state.text"
							:anti-tamper="antiTamper ?? state.antiTamper"
							:pointer-events="state.pointerEvents"
							:z-index="state.zIndex"
							:tag="state.tag"
							:opacity="state.opacity"
							class="story-watermark"
					>
						<div class="story-doc">
							<p>Content beneath the watermark.</p>
							<button type="button">I am still clickable</button>
						</div>
					</origam-watermark>
				</div>
        </template>
    </template>
    <template v-if="variant === 'token'">
        <origam-watermark text="TOKEN" color="var(--origam-color__text---primary)" data-cy="wm-token">
            <p>token colour</p>
        </origam-watermark>
    </template>
    <template v-if="variant === 'slots-default'">
<div class="story-shell">
				<origam-watermark
						text="CONFIDENTIAL — j.doe@example.com — 2026-05-15"
						:opacity="0.08"
						:angle="-30"
						:gap="140"
						color="#dc2626"
						class="story-watermark story-watermark--pdf"
				>
					<article class="story-pdf">
						<header class="story-pdf__header">
							<h2>Project Falcon — Q1 review</h2>
							<span>Page 1 / 3</span>
						</header>
						<p class="story-pdf__body">
							Lorem ipsum dolor sit amet, consectetur adipiscing
							elit. Sed do eiusmod tempor incididunt ut labore et
							dolore magna aliqua. Ut enim ad minim veniam, quis
							nostrud exercitation ullamco laboris nisi ut
							aliquip ex ea commodo consequat.
						</p>
						<p class="story-pdf__body">
							Duis aute irure dolor in reprehenderit in
							voluptate velit esse cillum dolore eu fugiat nulla
							pariatur. Excepteur sint occaecat cupidatat non
							proident, sunt in culpa qui officia deserunt mollit
							anim id est laborum.
						</p>
					</article>
				</origam-watermark>
			</div>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<div class="story-shell">
					<origam-watermark
							v-bind="state"
							class="story-watermark"
					>
						<div class="story-doc">
							<h3>Q1 2026 — Internal financial report</h3>
							<p>
								Revenue: <strong>€ 4.32 M</strong> (+18% YoY).
								Headcount: 42. Runway: 19 months.
							</p>
							<p>
								This block represents a confidential document
								preview. The diagonal overlay is repeated across
								the entire surface and stays out of the way of
								interactive content.
							</p>
							<button type="button">I am still clickable</button>
						</div>
					</origam-watermark>
				</div>
        </template>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'
    import type { IWatermarkProps } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamWatermark.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'functional' | 'slots-default' | 'default', antiTamper?: boolean }>()
    defineSlots<Record<string, never>>()

    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "design": (() => useStoryInitState<Partial<IWatermarkProps>>({
					text: 'CONFIDENTIAL',
					opacity: 0.1,
					angle: -30,
					gap: 120,
					fontSize: 16,
					color: '#111111',
					fontFamily: 'inherit',
					fontWeight: 400
				}))(),
    "functional": (() => useStoryInitState<Partial<IWatermarkProps>>({
					antiTamper: false,
					pointerEvents: 'none',
					zIndex: 1,
					tag: 'div',
					text: 'CONFIDENTIAL',
					opacity: 0.1
				}))(),
    "default": (() => useStoryInitState<IWatermarkProps>({
					text: 'CONFIDENTIAL',
					opacity: 0.1,
					angle: -30,
					gap: 120,
					fontSize: 16,
					color: '#111111',
					antiTamper: false,
					pointerEvents: 'none',
					zIndex: 1,
					tag: 'div'
				}))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

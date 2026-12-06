<template>
    <template v-if="variant === 'design'">
        <template v-for="state in [states['design']]" :key="state">
<origam-parallax :style="hostStyleTall" :event="PARALLAX_EVENT.SCROLL" :easing="PARALLAX_EASING.EASE_OUT">
					<origam-parallax-layer
							:tag="state.tag"
							:speed="state.speed"
							:offset-x="state.offsetX"
							:offset-y="state.offsetY"
							:z-index="state.zIndex"
					>
						<div :style="layerStyle">speed: {{ state.speed }} / offsetX: {{ state.offsetX }} / offsetY: {{ state.offsetY }}</div>
					</origam-parallax-layer>
				</origam-parallax>
				<div :style="scrollFiller"></div>
        </template>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<origam-parallax :style="hostStyleTall" :direction="PARALLAX_DIRECTION.BOTH">
					<origam-parallax-layer data-cy="parallax-layer-back" :speed="0.1" :mouse-x="10" :mouse-y="6">
						<div :style="layerStyle">back</div>
					</origam-parallax-layer>
					<origam-parallax-layer
							data-cy="parallax-layer-front"
							:speed="state.speed"
							:mouse-x="state.mouseX"
							:mouse-y="state.mouseY"
					>
						<div :style="layerStyle">front: mouse {{ state.mouseX }} / {{ state.mouseY }} px, scroll {{ state.speed }}</div>
					</origam-parallax-layer>
				</origam-parallax>
				<div :style="scrollFiller"></div>
        </template>
    </template>
    <template v-if="variant === 'origin'">
        <template v-for="state in [states['origin']]" :key="state">
<origam-parallax data-cy="parallax-origin-viewport" :style="hostStyleTall" :easing="PARALLAX_EASING.EASE_OUT" :origin="PARALLAX_ORIGIN.VIEWPORT">
					<origam-parallax-layer data-cy="parallax-origin-viewport-layer" :speed="state.speed">
						<div :style="layerStyle">origin: viewport (default)</div>
					</origam-parallax-layer>
				</origam-parallax>
				<origam-parallax data-cy="parallax-origin-top" :style="hostStyleTall" :easing="PARALLAX_EASING.EASE_OUT" :origin="state.origin">
					<origam-parallax-layer data-cy="parallax-origin-top-layer" :speed="state.speed">
						<div :style="layerStyle">origin: {{ state.origin }}</div>
					</origam-parallax-layer>
				</origam-parallax>
				<div :style="scrollFiller"></div>
        </template>
    </template>
    <template v-if="variant === 'scroll-container'">
<origam-parallax data-cy="parallax-plain" :style="hostStyleTall">
				<origam-parallax-layer data-cy="parallax-plain-layer" :speed="0.4">
					<div :style="layerStyle">plain ancestor (CSS path)</div>
				</origam-parallax-layer>
			</origam-parallax>
			<div :style="{ overflow: 'hidden' }" data-cy="parallax-ancestor">
				<origam-parallax data-cy="parallax-clipped" :style="hostStyleTall">
					<origam-parallax-layer data-cy="parallax-clipped-layer" :speed="0.4">
						<div :style="layerStyle">overflow: hidden ancestor</div>
					</origam-parallax-layer>
				</origam-parallax>
			</div>
			<div :style="scrollFiller"></div>
    </template>
    <template v-if="variant === 'slots-default'">
<origam-parallax :style="hostStyleTall" :event="PARALLAX_EVENT.SCROLL">
				<origam-parallax-layer :speed="0.4">
					<strong :style="layerStyle">Custom slot content</strong>
				</origam-parallax-layer>
			</origam-parallax>
			<div :style="scrollFiller"></div>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<origam-parallax :style="hostStyleTall" :event="PARALLAX_EVENT.SCROLL" :easing="PARALLAX_EASING.SPRING">
					<origam-parallax-layer v-bind="state">
						<div :style="layerStyle">Playground</div>
					</origam-parallax-layer>
				</origam-parallax>
				<div :style="scrollFiller"></div>
        </template>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'
    import type { CSSProperties } from 'vue'
    import { PARALLAX_DIRECTION, PARALLAX_EASING, PARALLAX_EVENT, PARALLAX_ORIGIN } from 'origam/enums'
    import type { IParallaxLayerProps, IParallaxProps } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamParallaxLayer.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'functional' | 'origin' | 'scroll-container' | 'slots-default' | 'default' }>()
    defineSlots<Record<string, never>>()

    const hostStyleTall: CSSProperties = {
    	width: '100%',
    	height: '420px',
    	backgroundColor: '#222',
    	backgroundImage: "url('https://picsum.photos/seed/origam-parallax-layer/1600/900')",
    	backgroundSize: 'cover',
    	backgroundPosition: 'center'
    }

    const layerStyle: CSSProperties = {
    	display: 'flex',
    	alignItems: 'center',
    	justifyContent: 'center',
    	width: '100%',
    	height: '100%',
    	fontWeight: '600',
    	fontSize: '1.1rem',
    	color: '#fff',
    	textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
    	textAlign: 'center',
    	padding: '0 16px'
    }

    const scrollFiller: CSSProperties = {
    	height: '80vh'
    }

    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "design": (() => useStoryInitState<IParallaxLayerProps>({
					tag: 'div',
					speed: 0.5,
					offsetX: 0,
					offsetY: 0,
					zIndex: undefined
				}))(),
    "functional": (() => useStoryInitState<IParallaxLayerProps>({
					speed: 0.3,
					mouseX: 40,
					mouseY: 24
				}))(),
    "origin": (() => useStoryInitState<Partial<IParallaxProps>>({
					origin: PARALLAX_ORIGIN.PAGE_TOP,
					speed: 0.35
				}))(),
    "default": (() => useStoryInitState<IParallaxLayerProps>({
					tag: 'div',
					speed: 0.5,
					offsetX: 0,
					offsetY: 0,
					zIndex: undefined
				}))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

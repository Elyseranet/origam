<template>
	<origam-overlay
			:id="id"
			ref="origamOverlayRef"
			v-model="isActive"
			:activator-props="activatorProps"
			:class="tooltipClasses"
			:location="location"
			:origin="origin"
			:style="tooltipStyles"
			:transition="transition"
			absolute
			disable-global-stack
			persistent
			:role="isActive ? 'tooltip' : undefined"
			v-bind="{...overlayProps, ...scopeId}"
	>
		<template #activator="{props}">
			<slot
					name="activator"
					v-bind="{props}"
			/>
		</template>

		<template #default>
			<div
					v-contrast
					:class="tooltipContentClasses"
					:style="[colorStyles, typographyStyles]"
			>
				<slot name="default">
					<span>{{ text }}</span>
				</slot>
			</div>
		</template>
	</origam-overlay>
</template>

<script
		lang="ts"
		setup
>
	import { computed, mergeProps, onBeforeUnmount, ref, StyleValue, toRef, watch } from 'vue'
	import OrigamFade from '../Transition/OrigamFade.vue'
	import OrigamOverlay from '../Overlay/OrigamOverlay.vue'
	import OrigamTranslateScale from '../Transition/OrigamTranslateScale.vue'

	import { useActivated } from '../../composables/Commons/activated.composable'
	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useScopeId } from '../../composables/Commons/scopeId.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import { IN_BROWSER } from '../../consts/Commons/commons.const'

	import vContrast from '../../directives/Contrast/contrast.directive'

	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'
	import { INLINE } from '../../enums/Commons/anchor.enum'
	import { LOCATION_STRATEGIES } from '../../enums/Commons/location.enum'
	import { SCROLL_STRATEGIES } from '../../enums/Commons/scroll.enum'

	import type { ITooltipProps, ITooltipEmits, ITooltipSlots } from '../../interfaces/Tooltip/tooltip.interface'


	import type { TAnchor } from '../../types/Commons/anchor.type'
	import type { TOrigamOverlay } from '../../types/Overlay/overlay.type'

	import { forwardRefs } from '../../utils/Commons/forwardRefs.util'
	import { getUid } from '../../utils/Commons/getCurrentInstance.util'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * #2055 (WCAG 2.1.1 / 1.4.13) — `closeDelay` leaves the pointer the time to
	 * cross the offset to the content. `openOnFocus` stays `undefined` (Vue would
	 * coerce it to `false`) so keyboard focus shows what hover shows.
	 ********************************************************/

	const props = withDefaults(defineProps<ITooltipProps>(), {
		closeOnBack: false,
		closeDelay: 250,
		location: INLINE.RIGHT,
		locationStrategy: LOCATION_STRATEGIES.CONNECTED,
		eager: true,
		minWidth: 0,
		offset: 10,
		openOnClick: false,
		openOnFocus: undefined,
		openOnHover: true,
		origin: 'auto',
		scrim: false,
		scrollStrategy: SCROLL_STRATEGIES.REPOSITION,
		transition: false
	})

	defineEmits<ITooltipEmits>()

	defineSlots<ITooltipSlots>()

	const {filterProps} = useProps<ITooltipProps>(props)

	// `useBothColor` produces inline `color: …` and `background-color: …`
	// declarations from intent props. Pre-fix `ITooltipProps` did NOT
	// extend `IColorProps`, so a consumer `<origam-tooltip
	// color="primary">` was a silent no-op despite the SCSS reading
	// `var(--origam-tooltip---background-color)` from the design tokens.
	// Wired here so the inline declaration on `.origam-tooltip__content`
	// wins via inline-style specificity.
	// Phase 3 (Vague C) — class-first companion alongside inline styles.
	/*********************************************************
	 * Composables
	 ********************************************************/

	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))
	const {typographyStyles} = useTypography(props, 'tooltip')

	/*********************************************************
	 * Value
	 ********************************************************/

	const isActive = useVModel(props, 'modelValue')
	const {scopeId} = useScopeId()

	const uid = getUid()
	const id = computed(() => props.id || `origam-tooltip-${uid}`)

	const origamOverlayRef = ref<TOrigamOverlay>()

	/*********************************************************
	 * Escape — #2053 / #2055 (WCAG 1.4.13)
	 *
	 * @description
	 * The tooltip stays out of the overlay stack, so it takes `Escape` itself,
	 * in the capture phase: the key dismisses the tooltip and nothing under it.
	 ********************************************************/
	const handleEscape = (e: KeyboardEvent) => {
		if (e.key !== KEYBOARD_VALUES.ESC) return

		e.stopPropagation()
		isActive.value = false
	}

	const isActivated = useActivated()

	if (IN_BROWSER) {
		watch(() => isActivated.value && isActive.value, (val) => {
			window[val ? 'addEventListener' : 'removeEventListener']('keydown', handleEscape as EventListener, true)
		}, {immediate: true})

		onBeforeUnmount(() => window.removeEventListener('keydown', handleEscape as EventListener, true))
	}

	const location = computed(() => {
		return props.location.split(' ').length > 1
				? props.location
				: props.location + ' center' as TAnchor
	})

	const origin = computed(() => {
		return (
				props.origin === 'auto' ||
				props.origin === 'overlap' ||
				props.origin.split(' ').length > 1 ||
				props.location.split(' ').length > 1
		) ? props.origin
				: props.origin + ' center' as TAnchor | 'auto' | 'overlap'
	})

	const transition = computed(() => {
		if (props.transition) return props.transition
		return {component: isActive.value ? OrigamTranslateScale : OrigamFade}
	})

	const activatorProps = computed(() => {
		return mergeProps({
			'aria-describedby': id.value
		}, props.activatorProps)
	})

	const wasPropPassed = usePassedProps(props)

	/*********************************************************
	 * Forwarded props
	 ********************************************************/

	const overlayProps = computed(() => {
		return {
			...pickPassed(filterPropsOf(OrigamOverlay, props, ['activatorProps', 'class', 'style', 'modelValue', 'location', 'origin', 'transition', 'disableGlobalStack', 'absolute', 'persistent', 'id']), wasPropPassed, OrigamOverlay),
			openOnFocus: props.openOnFocus ?? props.openOnHover
		}
	})

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const tooltipStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const tooltipContentClasses = computed(() => {
		return [
			'origam-tooltip__content',
			colorClasses.value
		]
	})
	const tooltipClasses = computed(() => {
		return [
			'origam-tooltip',
			props.class
		]
	})
	const {id: styleId, css, load, isLoaded, unload} = useStyle(tooltipStyles)


	/*********************************************************
	 * Expose
	 ********************************************************/
	defineExpose(forwardRefs({filterProps,
		css,
		id,
		load,
		unload,
		isLoaded,
		styleId
	}, origamOverlayRef))
</script>

<style
		lang="scss"
		scoped
>
	.origam-tooltip {
		@at-root :global(#{&}) {
			background-color: transparent;
			z-index: var(--origam-tooltip---z-index, 1070);
		}
	}

	.origam-tooltip__content {
		@at-root :global(#{&}) {
			background-color: var(--origam-tooltip---background-color, var(--origam-color__neutral---800));
			color: var(--origam-tooltip---color, var(--origam-color__text---inverse));
			backdrop-filter: var(--origam-tooltip---backdrop-filter, none);
			-webkit-backdrop-filter: var(--origam-tooltip---backdrop-filter, none);
			font-size: var(--origam-tooltip---font-size, 0.75rem);
			font-weight: var(--origam-tooltip---font-weight, 500);
			line-height: var(--origam-tooltip---line-height, 1.5);
			padding-block: var(--origam-tooltip---padding-block, 4px);
			padding-inline: var(--origam-tooltip---padding-inline, 8px);
			border-radius: var(--origam-tooltip---border-radius, 4px);
			max-width: var(--origam-tooltip---max-width, 300px);
			opacity: var(--origam-tooltip---opacity, 1);
			display: inline-block;
			width: max-content;
		}
	}
</style>

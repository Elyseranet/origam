<template>
	<hr
			:id="id"
			:aria-orientation="dividerOrientation"
			:class="dividerClasses"
			:role="dividerRole"
			:style="dividerStyles"
	/>
</template>

<script
		lang="ts"
		setup
>
	import { computed, StyleValue, toRef, useAttrs } from 'vue'
	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { DIRECTION } from '../../enums/Commons/direction.enum'

	import type { IDividerEmits, IDividerProps, IDividerSlots } from '../../interfaces/Divider/divider.interface'

	import { convertToUnit } from '../../utils/Commons/commons.util'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props and attrs setup. Orientation and role are derived from
	 * the HTML `role` attribute so screen readers can override the
	 * separator semantics when needed.
	 ********************************************************/
	const attrs = useAttrs()

	const props = withDefaults(defineProps<IDividerProps>(), {
		direction: DIRECTION.HORIZONTAL
	})

	const {filterProps} = useProps<IDividerProps>(props)

	defineEmits<IDividerEmits>()

	defineSlots<IDividerSlots>()

	/*********************************************************
	 * Accessibility
	 *
	 * @description
	 * Computes aria-orientation and role for the <hr> element.
	 ********************************************************/
	const dividerOrientation = computed(() => {
		return !attrs.role || attrs.role === 'separator'
				? props.direction
				: undefined
	})
	const dividerRole = computed(() => {
		return `${attrs.role || 'separator'}`
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * dividerClasses and dividerStyles computed properties.
	 * Length and thickness are forwarded as CSS custom properties.
	 ********************************************************/
	// Phase 3 (Vague D) — class-first companion alongside inline styles.

	/*********************************************************
	 * Color
	 ********************************************************/

	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {marginClasses, marginStyles} = useMargin(props)

	const dividerClasses = computed(() => {
		return [
			'origam-divider',
			`origam-divider--${props.direction}`,
			{
				'origam-divider--inset': props.inset
			},
			colorClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const dividerStyles = computed(() => {
		const styles = [
			marginStyles.value,
			colorStyles.value,
			props.style
		]

		if (props.length) {
			styles.push({[props.direction === DIRECTION.VERTICAL ? '--origam-divider---max-height' : '--origam-divider---max-width']: convertToUnit(props.length)})
		}

		if (props.thickness) {
			styles.push({[props.direction === DIRECTION.VERTICAL ? '--origam-divider---border-right-width' : '--origam-divider---border-top-width']: convertToUnit(props.thickness)})
		}

		return styles as StyleValue
	})
	const {id, css, load, isLoaded, unload} = useStyle(dividerStyles, () => props.id)


	/*********************************************************
	 * Undeclared CSS variables (#598)
	 *
	 * @description
	 * `--origam-divider---border-{top,right}-width`: written per
	 * instance by the `thickness` prop and fall back to
	 * `--origam-divider---thickness`; declaring them would hide that
	 * token.
	 ********************************************************/

	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Forwards filterProps to parent components.
	 ********************************************************/
	defineExpose({
		filterProps,
		css,
		id,
		load,
		unload,
		isLoaded
	})
</script>

<style
		lang="scss"
		scoped
>
	.origam-divider {
		@at-root :global(#{&}) {
			display: block;
			flex: 1 1 100%;
			height: 0px;
			max-height: 0px;
			max-width: var(--origam-divider---max-width, 100%);
			opacity: var(--origam-divider---opacity, 0.12);
			transition: inherit;
			border-style: var(--origam-divider---border-style, solid);

			border-top-width: var(--origam-divider---border-top-width, var(--origam-divider---thickness, thin));
			border-right-width: 0;
			border-bottom-width: 0;
			border-left-width: 0;
		}
		// ⛔ #950 — zero-specificity defaults. `:where(&)` compiles to
		// `:where(.origam-divider[data-v-hash])` = (0,0,0), so the
		// scale-driven utility class (`.origam--m-6` from `margin="6"`)
		// wins the cascade. Without it the scoped compiler pushes this
		// rule to (0,2,0) and beats the utility's (0,1,0) — and with
		// `margin: 0` as the default the prop painted nothing at all.
		// Only the DEFAULT is lowered: `&--vertical` (`margin-left`) and
		// `&--inset` (`margin-inline-start`) below keep their (0,2,0) and
		// still win when those modifiers are active.
		//
		// The `padding-*` defaults below are deliberately LEFT at (0,2,0):
		// this component never calls `usePadding`, so it exposes no
		// `padding` prop and there is no utility class to make room for.
		// The census did not list Divider/padding as a suspect either.
		:where(&) {
			margin: 0;
			margin-block: var(--origam-divider---margin-block, 0);
		}

		@at-root :global(#{&}) {
			padding-block-start: var(--origam-divider---padding-block-start, 0);
			padding-block-end: var(--origam-divider---padding-block-end, 0);
			padding-inline-start: var(--origam-divider---padding-inline-start, 0);
			padding-inline-end: var(--origam-divider---padding-inline-end, 0);
		}

		&--vertical {
			align-self: stretch;
			border-top-width: 0;
			border-right-width: var(--origam-divider---border-right-width, var(--origam-divider---thickness, thin));
			border-bottom-width: 0;
			border-left-width: 0;
			display: inline-flex;
			height: auto;
			margin-left: -1px;
			max-height: var(--origam-divider---max-height, 100%);
			max-width: 0px;
			vertical-align: text-bottom;
			width: 0px;
		}

		&--inset {
			margin-inline-start: var(--origam-divider--inset---margin-inline-start, 16px);
			max-width: calc(100% - var(--origam-divider--inset---margin-inline-start, 16px));

			&.origam-divider--vertical {
				margin-block-start: var(--origam-divider--inset---margin-block-start, 8px);
				max-height: calc(100% - var(--origam-divider--inset---margin-block-start, 8px) * 2);
			}
		}
	}
</style>

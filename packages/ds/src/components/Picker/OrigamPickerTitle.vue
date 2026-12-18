<template>
	<component
			:is="tag"
			:id="id"
			:class="pickerTitleClasses"
			:style="pickerTitleStyles"
	>
		<slot name="default">
			{{ title }}
		</slot>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, StyleValue, toRef } from "vue"
	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'

	import type { IPickerTitleEmits, IPickerTitleProps, IPickerTitleSlots } from '../../interfaces/Picker/picker-title.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props and filterProps for the PickerTitle component.
	 ********************************************************/
	const props = withDefaults(defineProps<IPickerTitleProps>(), {
		tag: 'div'
	})

	const {filterProps} = useProps<IPickerTitleProps>(props)

	defineEmits<IPickerTitleEmits>()

	defineSlots<IPickerTitleSlots>()

	/*********************************************************
	 * Color
	 *
	 * @description
	 * `useBothColor` produces inline `color: …` and `background-color: …`
	 * declarations. Pre-fix the SCSS read `var(--origam-picker-title---color)`
	 * from tokens but the consumer's `color`/`bgColor` props had no path
	 * to the rendered element.
	 ********************************************************/
	// Phase 3 (Vague D) — class-first companion alongside inline styles.
	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))
	const {typographyStyles} = useTypography(props, 'picker-title')

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * pickerTitleStyles and pickerTitleClasses compose the BEM element.
	 ********************************************************/
	const pickerTitleStyles = computed(() => {
		return [
			colorStyles.value,
			typographyStyles.value,
			props.style
		] as StyleValue
	})
	const pickerTitleClasses = computed(() => {
		return [
			'origam-picker-title',
			colorClasses.value,
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(pickerTitleStyles, () => props.id)


	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Exposes filterProps to parent ref consumers.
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
	.origam-picker-title {
		@at-root :global(#{&}) {
			text-transform: var(--origam-picker-title---text-transform, uppercase);
			font-size: var(--origam-picker-title---font-size, .75rem);
			padding-inline: var(--origam-picker-title---padding-inline, 24px 12px);
			padding-block: var(--origam-picker-title---padding-block, 16px);
			font-weight: var(--origam-picker-title---font-weight, 400);
			letter-spacing: var(--origam-picker-title---letter-spacing, .1666666667em);
			color: var(--origam-picker-title---color, inherit);
		}
	}
</style>

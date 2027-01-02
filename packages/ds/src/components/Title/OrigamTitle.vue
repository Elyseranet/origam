<template>
	<component
			:is="tag"
			:id="id"
			v-contrast
			:data-origam-color-locked="colorLocked"
			:class="titleClasses"
			:style="titleStyles"
	>
		<slot
				v-if="hasContent"
				name="default"
		>
			{{ text }}
		</slot>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, StyleValue, toRef, useSlots } from 'vue'
	import { useBorder } from '../../composables/Commons/border.composable'
	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'

	import vContrast from '../../directives/Contrast/contrast.directive'

	import type { ITitleEmits, ITitleProps, ITitleSlots } from '../../interfaces/Title/title.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props with defaults, filterProps utility, and slot ref.
	 ********************************************************/
	/*********************************************************
	 * tag
	 *
	 * @description
	 * ⛔ Not `h1`, which a page should have only once. The right level depends
	 * on the page: pass `tag` when it matters.
	 ********************************************************/
	const props = withDefaults(defineProps<ITitleProps>(), {tag: 'h2'})

	const {filterProps} = useProps<ITitleProps>(props)

	defineEmits<ITitleEmits>()

	defineSlots<ITitleSlots>()

	/*********************************************************
	 * Color
	 ********************************************************/

	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))

	/*********************************************************
	 * Color lock
	 *
	 * @description
	 * An explicit foreground `color` locks the element so `v-contrast` keeps
	 * the intentional colour instead of forcing black/white (same rule as
	 * OrigamBtn, #1962).
	 ********************************************************/
	const colorLocked = computed(() => (props.color ? 'true' : undefined))

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {densityClasses} = useDensity(props)
	const slots = useSlots()
	const {borderClasses, borderStyles} = useBorder(props)
	const {paddingClasses, paddingStyles} = usePadding(props)
	const {marginClasses, marginStyles} = useMargin(props)
	const {typographyStyles} = useTypography(props, 'title')

	const hasContent = computed(() => {
		return slots.default || props.text
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Root element classes and styles.
	 ********************************************************/
	const titleStyles = computed(() => {
		return [
			colorStyles.value,
			borderStyles.value,
			paddingStyles.value,
			marginStyles.value,
			typographyStyles.value,
			props.style
		] as StyleValue
	})
	const titleClasses = computed(() => {
		return [
			'origam-title',
			colorClasses.value,
			densityClasses.value,
			borderClasses.value,
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	/*********************************************************
	 * styleId
	 *
	 * @description
	 * ⛔ Keep the alias: named `id`, it would hide the `id` prop in the
	 * template and the consumer's id would be lost.
	 ********************************************************/
	const {id: styleId, css, load, isLoaded, unload} = useStyle(titleStyles, () => props.id)


	/*********************************************************
	 * Undeclared CSS variables (#598)
	 *
	 * @description
	 * `--origam-title---font-size`: the default depends on the heading
	 * level of the instance.
	 ********************************************************/

	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Public API surface exposed to parent refs.
	 ********************************************************/
	defineExpose({
		filterProps,
		css,
		id: styleId,
		load,
		unload,
		isLoaded
	})
</script>

<style
		lang="scss"
		scoped
>
	.origam-title {
		@at-root :global(#{&}) {
			color:          var(--origam-title---color);
			font-family:    var(--origam-title---font-family);
			font-size:      var(--origam-title---font-size, var(--origam-title---font-size-md));
			font-weight:    var(--origam-title---font-weight);
			font-style:     var(--origam-title---font-style, inherit);
			letter-spacing: var(--origam-title---letter-spacing);
			text-transform: var(--origam-title---text-transform, inherit);
			line-height:    var(--origam-title---line-height);
		}
		// ⛔ #950 — zero-specificity default. `:where(&)` compiles to
		// `:where(.origam-title[data-v-hash])` = (0,0,0), so the
		// scale-driven utility class (`.origam--m-6` from `margin="6"`)
		// wins the cascade. Without it the scoped compiler pushes this
		// rule to (0,2,0), beats the utility's (0,1,0), and the scale
		// form of `margin` goes silently inert. Only the DEFAULT is
		// lowered — `&--density-*` and other modifiers keep their (0,2,0).
		:where(&) {
			margin-block-start: var(--origam-title---margin-block-start);
			margin-block-end:   var(--origam-title---margin-block-end);
		}

		&--density-compact {
			font-size: var(--origam-title---font-size, var(--origam-title---font-size-xs));
		}

		&--density-default {
			font-size: var(--origam-title---font-size, var(--origam-title---font-size-md));
		}

		&--density-comfortable {
			font-size: var(--origam-title---font-size, var(--origam-title---font-size-xl));
		}
	}
</style>

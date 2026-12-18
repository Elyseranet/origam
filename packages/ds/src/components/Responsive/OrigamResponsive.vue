<template>
	<component
			:is="tag"
			:id="id"
			:class="responsiveClasses"
			:style="responsiveStyles"
	>
		<slot name="additional"/>
		<component
				:is="tag"
				v-if="slots.default"
				:class="responsiveContentClasses"
		>
			<slot name="default"/>
		</component>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, StyleValue, useSlots } from 'vue'
	import { useAspectRatio } from '../../composables/Responsive/aspect.composable'
	import { useBorder } from '../../composables/Commons/border.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import type {
		IResponsiveEmits,
		IResponsiveProps,
		IResponsiveSlots
	} from '../../interfaces/Responsive/responsive.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props and filterProps for the Responsive component.
	 ********************************************************/
	const props = withDefaults(defineProps<IResponsiveProps>(), {
		tag: 'div'
	})

	defineEmits<IResponsiveEmits>()

	defineSlots<IResponsiveSlots>()

	const {filterProps} = useProps<IResponsiveProps>(props)

	/*********************************************************
	 * Decorators & layout
	 *
	 * @description
	 * Aspect ratio, dimension, rounding, border, padding and
	 * margin composables.
	 ********************************************************/

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {aspectStyles} = useAspectRatio(props)
	const {dimensionStyles} = useDimension(props)
	const slots = useSlots()
	const {roundedClasses, roundedStyles} = useRounded(props)
	const {borderClasses, borderStyles} = useBorder(props)
	const {paddingClasses, paddingStyles} = usePadding(props)
	const {marginClasses, marginStyles} = useMargin(props)

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * responsiveStyles and responsiveClasses compose the BEM block.
	 *
	 * @description
	 * #709 — `aspectStyles` comes FIRST so an explicit dimension, a rounded
	 * or border style, and finally `props.style` all still outrank it. The
	 * native `aspect-ratio` property only ever fills in the dimension the
	 * consumer did NOT specify, so a consumer height keeps winning. It
	 * replaces the former `__sizer` child + pull-back margin pair, whose two
	 * halves cancelled each other in this column flex container.
	 ********************************************************/
	const responsiveStyles = computed(() => {
		return [
			aspectStyles.value,
			dimensionStyles.value,
			roundedStyles.value,
			borderStyles.value,
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})
	const responsiveClasses = computed(() => {
		return [
			'origam-responsive',
			roundedClasses.value,
			borderClasses.value,
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const responsiveContentClasses = computed(() => {
		return [
			'origam-responsive__content',
			props.contentClass
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(responsiveStyles, () => props.id)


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
	.origam-responsive {
		@at-root :global(#{&}) {
			display: var(--origam-responsive---display);
			flex: var(--origam-responsive---flex);
			flex-direction: var(--origam-responsive---flex-direction);
			max-height: var(--origam-responsive---max-height);
			max-width: var(--origam-responsive---max-width);
			min-width: var(--origam-responsive---min-width);
			min-height: var(--origam-responsive---min-height);
			overflow: var(--origam-responsive---overflow);
			position: var(--origam-responsive---position);
			width: var(--origam-responsive---width);
			height: var(--origam-responsive---height);
		}

		&__content {
			@at-root :global(#{&}) {
				flex: var(--origam-responsive__content---flex);
				max-width: var(--origam-responsive__content---max-width);
				margin: var(--origam-responsive__content---margin);
			}
		}
	}
</style>

<template>
	<figure
			:id="id"
			:class="figureClasses"
			:style="figureStyles"
	>
		<template
				v-for="part in parts"
				:key="part"
		>
			<figcaption
					v-if="part === 'caption'"
					class="origam-figure__caption"
			>
				<slot name="caption">{{ caption }}</slot>
				<small
						v-if="$slots.credit || credit"
						class="origam-figure__credit"
				>
					<slot name="credit">{{ credit }}</slot>
				</small>
			</figcaption>
			<slot v-else/>
		</template>
	</figure>
</template>

<script
		lang="ts"
		setup
>
	/*********************************************************
	 * OrigamFigure
	 *
	 * @description
	 * `<figure>` with its media and an optional caption, placed above or
	 * below.
	 ********************************************************/

	import { computed, StyleValue, toRef, useSlots } from 'vue'

	import { useBorder } from '../../composables/Commons/border.composable'
	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useElevation } from '../../composables/Commons/elevation.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import type { IFigureEmits, IFigureProps, IFigureSlots } from '../../interfaces/Figure/figure.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props and composable setup.
	 ********************************************************/
	const props = withDefaults(defineProps<IFigureProps>(), {
		captionPosition: 'bottom'
	})

	const { filterProps } = useProps<IFigureProps>(props)

	defineEmits<IFigureEmits>()

	defineSlots<IFigureSlots>()

	const slots = useSlots()

	/*********************************************************
	 * Composables
	 ********************************************************/
	const { dimensionStyles } = useDimension(props)
	const { marginClasses, marginStyles } = useMargin(props)
	const { paddingClasses, paddingStyles } = usePadding(props)
	const { roundedClasses, roundedStyles } = useRounded(props)
	const { borderClasses, borderStyles } = useBorder(props)
	const { elevationClasses, elevationStyles } = useElevation(props)
	const { colorClasses, colorStyles } = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))

	/*********************************************************
	 * Parts
	 *
	 * @description
	 * HTML content model: `<figcaption>` is the first OR the last child of
	 * `<figure>`. The DOM order carries it (not CSS `order`), so reading
	 * order and accessible-name computation follow what is painted. Nothing
	 * is rendered when there is neither caption, credit nor matching slot.
	 ********************************************************/
	const hasCaption = computed(() => !!(props.caption || props.credit || slots.caption || slots.credit))

	const parts = computed(() => {
		if (!hasCaption.value) return ['media']
		return props.captionPosition === 'top' ? ['caption', 'media'] : ['media', 'caption']
	})

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const figureClasses = computed(() => {
		return [
			'origam-figure',
			`origam-figure--caption-${props.captionPosition}`,
			colorClasses.value,
			roundedClasses.value,
			borderClasses.value,
			elevationClasses.value,
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})

	const figureStyles = computed(() => {
		return [
			dimensionStyles.value,
			colorStyles.value,
			roundedStyles.value,
			borderStyles.value,
			elevationStyles.value,
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})

	const { id, css, load, isLoaded, unload } = useStyle(figureStyles, () => props.id)

	/*********************************************************
	 * Expose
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
	.origam-figure {
		@at-root :global(#{&}) {
			display: block;
			box-sizing: border-box;
		}

		// Zero specificity: the UA margin (1em 40px) is reset, but the margin
		// prop (utility classes, (0,1,0)) still wins the cascade.
		:where(&) {
			margin: 0;
		}

		&__caption {
			@at-root :global(#{&}) {
				padding-block: var(--origam-figure__caption---padding-block);
				font-size: var(--origam-figure__caption---font-size);
				color: var(--origam-figure__caption---color);
			}
		}

		&__credit {
			@at-root :global(#{&}) {
				display: block;
				font-size: inherit;
				color: var(--origam-figure__caption---credit-color);
			}
		}
	}
</style>

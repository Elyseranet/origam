<template>
	<component
			:is="tag"
			:id="id"
			:class="cardTextClasses"
			:style="cardTextStyles"
	>
		<slot name="default">
			<span>{{ text }}</span>
		</slot>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { useBorder } from '../../composables/Commons/border.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'
	import type { ICardTextEmits, ICardTextProps, ICardTextSlots } from '../../interfaces/Card/card-text.interface'

	import { computed, StyleValue } from 'vue'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props and filter for the card text body area.
	 ********************************************************/

	const props = withDefaults(defineProps<ICardTextProps>(), {tag: 'div'})

	const {filterProps} = useProps<ICardTextProps>(props)

	defineEmits<ICardTextEmits>()

	defineSlots<ICardTextSlots>()

	const {densityClasses} = useDensity(props)

	/*********************************************************
	 * Spacing / border / shape
	 *
	 * @description
	 * `ICardTextProps` extends IPaddingProps / IMarginProps / IBorderProps /
	 * IRoundedProps, and the scoped SCSS below already declares the matching
	 * `--origam-card-text---padding-*` / `margin-*` / `border-*` custom
	 * properties — the surface was designed to be settable. Only the wiring
	 * to the composables was missing, so `<origam-card-text padding="8px">`
	 * resolved to nothing. Inline declarations beat the scoped defaults.
	 ********************************************************/
	const {paddingClasses, paddingStyles} = usePadding(props)
	const {marginClasses, marginStyles} = useMargin(props)
	const {borderClasses, borderStyles} = useBorder(props)
	const {roundedClasses, roundedStyles} = useRounded(props)

	/*********************************************************
	 * Typography
	 *
	 * @description
	 * SCSS reads: font-size · font-weight · letter-spacing.
	 * lineHeight and fontFamily emit their vars but card-text SCSS has no
	 * corresponding rules — no visual effect for those two.
	 ********************************************************/

	const {typographyStyles} = useTypography(props, 'card-text')

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composes BEM classes and passes through host styles.
	 ********************************************************/

	const cardTextStyles = computed(() => {
		return [
			typographyStyles.value,
			borderStyles.value,
			roundedStyles.value,
			marginStyles.value,
			paddingStyles.value,
			props.style
		] as StyleValue
	})
	const cardTextClasses = computed(() => {
		return [
			'origam-card-text',
			densityClasses.value,
			borderClasses.value,
			roundedClasses.value,
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(cardTextStyles, () => props.id)


	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Public API surface: filterProps.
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
	@layer origam {
	.origam-card-text {
		flex: var(--origam-card-text---flex);
		font-size: var(--origam-card-text---font-size);
		font-weight: var(--origam-card-text---font-weight);
		letter-spacing: var(--origam-card-text---letter-spacing);
		text-transform: var(--origam-card-text---text-transform);

		border-color: var(--origam-card-text---border-color);
		border-style: var(--origam-card-text---border-style);

		// #C2 — zero-specificity defaults so scale-driven utility classes
		// (`.origam--p-4`, `.origam--m-4`, `.origam--border-thick`,
		// `.origam--rounded-lg`) win the cascade. Without `:where()`, this
		// scoped rule's [data-v-hash] pushes each declaration to (0,2,0),
		// beating the utility's (0,1,0), and the corresponding prop's scale
		// form goes silently inert.
		:where(&) {
			padding-block-start: calc(var(--origam-card-text---padding-block-start) + var(--origam-card-text---density, 0px));
			padding-block-end: calc(var(--origam-card-text---padding-block-end) + var(--origam-card-text---density, 0px));
			padding-inline-start: calc(var(--origam-card-text---padding-inline-start) + var(--origam-card-text---density, 0px));
			padding-inline-end: calc(var(--origam-card-text---padding-inline-end) + var(--origam-card-text---density, 0px));

			margin-block-start: var(--origam-card-text---margin-block-start);
			margin-block-end: var(--origam-card-text---margin-block-end);
			margin-inline-start: var(--origam-card-text---margin-inline-start);
			margin-inline-end: var(--origam-card-text---margin-inline-end);

			border-width: var(--origam-card-text---border-width);
			border-radius: var(--origam-card-text---border-radius);
		}

		&--density-default {
			--origam-card-text---density: 0px;
		}

		&--density-compact {
			--origam-card-text---density: -8px;
		}

		&--density-comfortable {
			--origam-card-text---density: 8px;
		}
	}
	}
</style>

<style>
	@layer origam {
	:root {
		--origam-card-text---flex: 1 1 auto;
		--origam-card-text---font-size: 0.875rem;
		--origam-card-text---font-weight: 400;
		--origam-card-text---letter-spacing: 0.0178571429em;
		--origam-card-text---text-transform: none;

		--origam-card-text---border-top-width: 0;
		--origam-card-text---border-left-width: 0;
		--origam-card-text---border-bottom-width: 0;
		--origam-card-text---border-right-width: 0;
		--origam-card-text---border-width: var(--origam-card-text---border-top-width) var(--origam-card-text---border-left-width) var(--origam-card-text---border-bottom-width) var(--origam-card-text---border-right-width);
		--origam-card-text---border-color: rgba(0, 0, 0, 0.87);
		--origam-card-text---border-style: solid;
		--origam-card-text---border-start-start-radius: 0;
		--origam-card-text---border-start-end-radius: 0;
		--origam-card-text---border-end-start-radius: 0;
		--origam-card-text---border-end-end-radius: 0;
		--origam-card-text---border-radius: var(--origam-card-text---border-start-start-radius) var(--origam-card-text---border-start-end-radius) var(--origam-card-text---border-end-start-radius) var(--origam-card-text---border-end-end-radius);

		--origam-card-text---padding-block-start: 1rem;
		--origam-card-text---padding-block-end: 1rem;
		--origam-card-text---padding-inline-start: 1rem;
		--origam-card-text---padding-inline-end: 1rem;

		--origam-card-text---margin-block-start: 0;
		--origam-card-text---margin-block-end: 0;
		--origam-card-text---margin-inline-start: 0;
		--origam-card-text---margin-inline-end: 0;
	}
	}
</style>

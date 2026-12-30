<template>
	<component
			:is="resolvedTag"
			:id="id"
			:class="mainClasses"
			:style="mainStyles"
	>
		<div
				:class="{'origam-main__scroller': scrollable}"
				class="origam-main__wrapper"
		>
			<slot name="default"/>
		</div>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, inject, provide, ref, StyleValue, toRef } from 'vue'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useBorder } from '../../composables/Commons/border.composable'
	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useElevation } from '../../composables/Commons/elevation.composable'
	import { LAYOUT_DEFAULT_OFFSET } from '../../consts/Commons/layout.const'
	import { ORIGAM_MAIN_LANDMARK_KEY } from '../../consts/Main/main.const'
	import { useLayoutMain } from '../../composables/Commons/layout.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'
	import { useSsrBoot } from '../../composables/Commons/ssrBoot.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import type { ICommonsComponentSlots } from '../../interfaces/Commons/commons.interface'
	import type { IMainEmits, IMainProps } from '../../interfaces/Main/main.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props / filterProps for the component.
	 ********************************************************/
	const props = withDefaults(defineProps<IMainProps>(), {tag: 'main'})

	const {filterProps} = useProps<IMainProps>(props)

	defineEmits<IMainEmits>()

	defineSlots<ICommonsComponentSlots>()

	/*********************************************************
	 * Main landmark
	 *
	 * @description
	 * Nested under another `main` (an `OrigamPage` content, typically),
	 * renders a `div`: a document carries one `main`.
	 ********************************************************/
	const insideMain = inject(ORIGAM_MAIN_LANDMARK_KEY, ref(false))
	const resolvedTag = computed(() => insideMain.value && props.tag === 'main' ? 'div' : props.tag)

	provide(ORIGAM_MAIN_LANDMARK_KEY, computed(() => insideMain.value || props.tag === 'main'))

	/*********************************************************
	 * Layout & decorators
	 *
	 * @description
	 * Layout position offsets, SSR boot guard, rounded, border,
	 * padding and margin composables.
	 ********************************************************/

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {mainStyles: layoutMainStyles} = useLayoutMain()
	/*********************************************************
	 * #1961 — a side no layout item reserves is `0px`: written inline it would
	 * beat any consumer rule (`top: var(--head-h)`) without carrying information.
	 * Only reserved sides stay inline; the `--origam-layout---position-*` vars are untouched.
	 ********************************************************/
	const mainLayoutStyles = computed(() => {
		const styles = {...layoutMainStyles.value} as Record<string, unknown>
		for (const side of ['left', 'right', 'top', 'bottom']) {
			if (styles[side] === LAYOUT_DEFAULT_OFFSET) delete styles[side]
		}
		return styles
	})
	const {ssrBootStyles} = useSsrBoot()
	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))
	const {elevationClasses} = useElevation(props)
	const {roundedClasses, roundedStyles} = useRounded(props)
	const {borderClasses, borderStyles} = useBorder(props)
	const {paddingClasses, paddingStyles} = usePadding(props)
	const {marginClasses, marginStyles} = useMargin(props)

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * mainStyles aggregates layout, ssr-boot and decorator styles.
	 * mainClasses emits BEM modifiers.
	 ********************************************************/
	const {dimensionStyles} = useDimension(props)

	const mainStyles = computed(() => {
		return [
			dimensionStyles.value,
			mainLayoutStyles.value,
			ssrBootStyles.value,
			colorStyles.value,
			roundedStyles.value,
			borderStyles.value,
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})
	const mainClasses = computed(() => {
		return [
			'origam-main',
			{
				'origam-main--scrollable': props.scrollable
			},
			colorClasses.value,
			elevationClasses.value,
			roundedClasses.value,
			borderClasses.value,
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(mainStyles, () => props.id)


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
	.origam-main {
		$this: &;

		@at-root :global(#{&}) {
			flex: var(--origam-main---flex);
			max-width: var(--origam-main---max-width);
			background-color: var(--origam-main---background-color);
			color: var(--origam-main---color);
			transition-duration: var(--origam-main---transition-duration);
			transition-property: var(--origam-main---transition-property);
			transition-timing-function: var(--origam-main---transition-timing-function);
			padding-inline-start: var(--origam-layout---position-left);
			padding-inline-end: var(--origam-layout---position-right);
			padding-block-start: var(--origam-layout---position-top);
			padding-block-end: var(--origam-layout---position-bottom);
		}

		&__scroller {
			@at-root :global(#{&}) {
				max-width: var(--origam-main__scroller---max-width);
				position: var(--origam-main__scroller---position);
			}
		}

		&--scrollable {
			display: var(--origam-main---display);
			position: var(--origam-main---position);
			top: var(--origam-main---position-top);
			left: var(--origam-main---position-left);
			width: var(--origam-main---width);
			height: var(--origam-main---height);

			#{$this}__scroller {
				flex: 1 1 auto;
				overflow-y: auto;

				--origam-layout---position-left: 0px;
				--origam-layout---position-right: 0px;
				--origam-layout---position-top: 0px;
				--origam-layout---position-bottom: 0px;
			}
		}
	}
</style>

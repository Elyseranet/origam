<template>
	<component
			:is="tag"
			:id="id"
			:class="pageClasses"
			:style="pageStyles"
	>
		<header
				v-if="slots.header"
				class="origam-page__header"
		>
			<slot name="header"/>
		</header>

		<component
				:is="resolvedContentTag"
				class="origam-page__content"
		>
			<slot name="default"/>
		</component>

		<footer
				v-if="slots.footer"
				class="origam-page__footer"
		>
			<slot name="footer"/>
		</footer>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, inject, provide, ref, StyleValue, useSlots } from 'vue'

	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import { ORIGAM_MAIN_LANDMARK_KEY } from '../../consts/Main/main.const'

	import type { IPageEmits, IPageProps, IPageSlots } from '../../interfaces/Page/page.interface'

	/*********************************************************
	 * Global
	 ********************************************************/
	const props = withDefaults(defineProps<IPageProps>(), {tag: 'div'})

	const {filterProps} = useProps<IPageProps>(props)

	defineEmits<IPageEmits>()

	defineSlots<IPageSlots>()

	const slots = useSlots()

	/*********************************************************
	 * Main landmark
	 ********************************************************/
	const insideMain = inject(ORIGAM_MAIN_LANDMARK_KEY, ref(false))

	const resolvedContentTag = computed(() => {
		if (insideMain.value || props.tag === 'main') return 'div'

		return props.contentTag ?? 'main'
	})

	provide(ORIGAM_MAIN_LANDMARK_KEY, computed(() => {
		return insideMain.value || props.tag === 'main' || resolvedContentTag.value === 'main'
	}))

	/*********************************************************
	 * Composables
	 ********************************************************/
	const {dimensionStyles} = useDimension(props)
	const {paddingClasses, paddingStyles} = usePadding(props)
	const {marginClasses, marginStyles} = useMargin(props)

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const pageStyles = computed(() => {
		return [
			dimensionStyles.value,
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})
	const pageClasses = computed(() => {
		return [
			'origam-page',
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(pageStyles, () => props.id)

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
	.origam-page {
		@at-root :global(#{&}) {
			display: flex;
			flex-direction: column;
			box-sizing: border-box;
			gap: var(--origam-page---gap);
			min-height: var(--origam-page---min-height);
		}

		// #950 — zero specificity so the `padding` / `margin` scale utilities win.
		:where(&) {
			padding-block: var(--origam-page---padding-block);
			padding-inline: var(--origam-page---padding-inline);
			margin-block: var(--origam-page---margin-block);
			margin-inline: var(--origam-page---margin-inline);
		}

		&__content {
			@at-root :global(#{&}) {
				flex: 1 0 auto;
				min-width: 0;
			}
		}
	}
</style>

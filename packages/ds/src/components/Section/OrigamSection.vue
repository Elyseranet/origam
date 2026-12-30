<template>
	<component
			:is="tag"
			:id="id"
			:class="sectionClasses"
			:style="sectionStyles"
			:aria-labelledby="hasTitle ? titleId : undefined"
	>
		<div class="origam-section__container">
			<div class="origam-section__body">
				<div class="origam-section__content">
					<origam-title
							v-if="hasTitle"
							:id="titleId"
							:tag="titleTag"
							class="origam-section__title"
					>
						<slot name="title">{{ title }}</slot>
					</origam-title>

					<slot name="default"/>
				</div>

				<div
						v-if="slots.media"
						class="origam-section__media"
				>
					<slot name="media"/>
				</div>
			</div>
		</div>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, StyleValue, toRef, useId, useSlots } from 'vue'

	import OrigamTitle from '../Title/OrigamTitle.vue'

	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import type { ISectionEmits, ISectionProps, ISectionSlots } from '../../interfaces/Section/section.interface'

	/*********************************************************
	 * Global
	 ********************************************************/
	const props = withDefaults(defineProps<ISectionProps>(), {tag: 'section', titleTag: 'h2'})

	const {filterProps} = useProps<ISectionProps>(props)

	defineEmits<ISectionEmits>()

	defineSlots<ISectionSlots>()

	const slots = useSlots()

	/*********************************************************
	 * Title
	 ********************************************************/
	const titleId = `origam-section-title-${useId()}`
	const hasTitle = computed(() => Boolean(props.title || slots.title))

	/*********************************************************
	 * Composables
	 ********************************************************/
	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))
	const {dimensionStyles} = useDimension(props)
	const {paddingClasses, paddingStyles} = usePadding(props)
	const {marginClasses, marginStyles} = useMargin(props)

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const sectionStyles = computed(() => {
		return [
			dimensionStyles.value,
			paddingStyles.value,
			marginStyles.value,
			colorStyles.value,
			props.style
		] as StyleValue
	})
	const sectionClasses = computed(() => {
		return [
			'origam-section',
			props.layout && `origam-section--layout-${props.layout}`,
			colorClasses.value,
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(sectionStyles, () => props.id)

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
	.origam-section {
		$this: &;

		@at-root :global(#{&}) {
			box-sizing: border-box;
		}

		// Zero specificity (#950): the `padding`, `margin` and colour utilities
		// must win. The `resolved` vars are re-declared on every section so a
		// nested one never inherits its parent's layout.
		:where(&) {
			--origam-section---resolved-padding-block: var(--origam-section---padding-block);
			--origam-section---resolved-padding-inline: var(--origam-section---padding-inline);
			--origam-section---resolved-max-width: var(--origam-section---max-width);
			--origam-section---resolved-align: start;

			padding-block: var(--origam-section---resolved-padding-block);
			padding-inline: var(--origam-section---resolved-padding-inline);
			margin-block: var(--origam-section---margin-block);
			background-color: var(--origam-section---background-color);
			color: var(--origam-section---color);
			text-align: var(--origam-section---resolved-align);
		}

		&__container {
			@at-root :global(#{&}) {
				container-type: inline-size;
				width: 100%;
				max-width: var(--origam-section---resolved-max-width);
				margin-inline: auto;
			}
		}

		&__body {
			@at-root :global(#{&}) {
				display: grid;
				grid-template-columns: minmax(0, 1fr);
				gap: var(--origam-section---gap);
				align-items: center;
			}
		}

		&__content {
			@at-root :global(#{&}) {
				display: flex;
				flex-direction: column;
				gap: var(--origam-section---gap);
				min-width: 0;
			}
		}

		&__media {
			@at-root :global(#{&}) {
				min-width: 0;
			}
		}

		&__title {
			margin-block: 0;
		}

		&--layout-hero {
			--origam-section---resolved-padding-block: var(--origam-section--hero---padding-block);
			--origam-section---resolved-align: center;
		}

		&--layout-centered {
			--origam-section---resolved-max-width: var(--origam-section--centered---max-width);
			--origam-section---resolved-align: center;
		}

		&--layout-full-bleed {
			--origam-section---resolved-padding-inline: var(--origam-space---0);
			--origam-section---resolved-max-width: none;
		}

		// 48rem of the section itself, not of the viewport.
		@container (min-width: 48rem) {
			&--layout-split #{$this}__body {
				grid-template-columns: repeat(2, minmax(0, 1fr));
			}
		}
	}
</style>

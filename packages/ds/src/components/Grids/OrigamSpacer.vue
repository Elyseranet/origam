<template>
	<component
			:is="tag"
			:id="id"
			:class="spacerClasses"
			:style="spacerStyles"
	>
		<slot name="default"/>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, StyleValue } from 'vue'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import type {
		ISpacerEmits,
		ISpacerProps,
		ISpacerSlots
	} from '../../interfaces/Grids/spacer.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props and composable setup.
	 ********************************************************/
	const props = withDefaults(defineProps<ISpacerProps>(), {tag: 'div'})

	const {filterProps} = useProps<ISpacerProps>(props)

	defineEmits<ISpacerEmits>()

	defineSlots<ISpacerSlots>()

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composable-driven class and style composition.
	 ********************************************************/
	const spacerStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const spacerClasses = computed(() => {
		return [
			'origam-spacer',
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(spacerStyles, () => props.id)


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
	@layer origam {
	.origam-spacer {
		flex-grow: var(--origam-spacer---flex-grow);
		min-width: var(--origam-spacer---min-size, 0);
		min-height: var(--origam-spacer---min-size, 0);
	}
	}
</style>

<style>
	@layer origam {
	:root {
		--origam-spacer---flex-grow: 1;
	}
	}
</style>

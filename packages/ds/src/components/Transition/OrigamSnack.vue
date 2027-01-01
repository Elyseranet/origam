<template>
	<component
			:is="tag"
			:name="name"
			v-bind="transitionProps"
	>
		<slot name="default"/>
	</component>
</template>

<script
		lang="ts"
		setup
>
	/*********************************************************
	 * OrigamSnack
	 *
	 * @description
	 * Snackbar transition that fades and scales content in, and fades it
	 * out.
	 ********************************************************/

	import { useCssTransition } from '../../composables/Transition/cssTransition.composable'
	import { useProps } from '../../composables/Commons/props.composable'

	import type { ITransitionEmits, ITransitionProps, ITransitionSlots } from '../../interfaces/Transition/transition.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props with defaults and filterProps utility.
	 ********************************************************/
	const props = withDefaults(defineProps<ITransitionProps>(), {
		name: 'origam-transition--snack'
	})

	const {filterProps} = useProps<ITransitionProps>(props)

	defineEmits<ITransitionEmits>()

	defineSlots<ITransitionSlots>()

	/*********************************************************
	 * Transition
	 *
	 * @description
	 * CSS-driven snackbar scale/opacity transition delegated
	 * to useCssTransition.
	 ********************************************************/

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {name, tag, transitionProps} = useCssTransition(props)

	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Public API surface exposed to parent refs.
	 ********************************************************/
	defineExpose({
		filterProps
	})
</script>

<style lang="scss">
	@use '../../assets/scss/helpers' as ds;

	.origam-transition--snack {
		&-enter-active {
			transition-duration: var(--origam-transition--snack-enter-active---transition-duration);
			transition-timing-function: var(--origam-transition--snack-enter-active---transition-timing-function);
			transition-property: opacity, transform;
		}

		&-leave-active {
			transition-duration: var(--origam-transition--snack-leave-active---transition-duration);
			transition-timing-function: var(--origam-transition--snack-leave-active---transition-timing-function);
			transition-property: opacity;
		}

		&-enter-from {
			opacity: 0;
			transform: scale(.8);
		}

		&-leave-to {
			opacity: 0;
		}

		@include ds.ds-reduced-motion {
			&-enter-active,
			&-leave-active {
				transition-duration: 0.01ms !important;
			}
		}
	}
</style>

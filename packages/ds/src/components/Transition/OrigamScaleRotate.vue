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
		name: 'origam-transition--scale-rotate'
	})

	const {filterProps} = useProps<ITransitionProps>(props)

	defineEmits<ITransitionEmits>()

	defineSlots<ITransitionSlots>()

	/*********************************************************
	 * Transition
	 *
	 * @description
	 * CSS-driven scale-rotate transition delegated to
	 * useCssTransition.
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
	@layer origam {

	.origam-transition--scale-rotate {
		&-enter-active {
			transition-duration: var(--origam-transition--scale-rotate-enter-active---transition-duration);
			transition-timing-function: var(--origam-transition--scale-rotate-enter-active---transition-timing-function);
		}

		&-leave-active {
			transition-duration: var(--origam-transition--scale-rotate-leave-active---transition-duration);
			transition-timing-function: var(--origam-transition--scale-rotate-leave-active---transition-timing-function);
		}

		&-move {
			transition-duration: var(--origam-transition--scale-rotate-move---transition-duration);
			transition-property: transform;
			transition-timing-function: var(--origam-transition--scale-rotate-move---transition-timing-function);
		}

		&-enter-from {
			opacity: 0;
			transform: scale(0) rotate(-45deg);
		}

		&-enter-active,
		&-leave-active {
			transition-property: transform, opacity !important;
		}

		@include ds.ds-reduced-motion {
			&-enter-active,
			&-leave-active,
			&-move {
				transition-duration: 0.01ms !important;
			}
		}
	}
	}
</style>

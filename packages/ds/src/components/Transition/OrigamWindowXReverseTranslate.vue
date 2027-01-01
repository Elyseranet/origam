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
	 * OrigamWindowXReverseTranslate
	 *
	 * @description
	 * Window transition sliding horizontally: new content enters from
	 * the left, old content leaves to the right.
	 ********************************************************/

	import { useProps } from '../../composables/Commons/props.composable'
	import { useWindowTransition } from '../../composables/Transition/windowTransition.composable'

	import type { ITransitionEmits, ITransitionSlots } from '../../interfaces/Transition/transition.interface'
	import type { ITransitionWindowProps } from '../../interfaces/Transition/transition-window.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props with defaults and filterProps utility.
	 ********************************************************/
	const props = withDefaults(defineProps<ITransitionWindowProps>(), {
		name: 'origam-transition--window-x-reverse-translate'
	})

	const {filterProps} = useProps<ITransitionWindowProps>(props)

	defineEmits<ITransitionEmits>()

	defineSlots<ITransitionSlots>()

	/*********************************************************
	 * Transition
	 *
	 * @description
	 * Window horizontal reverse-slide transition delegated to
	 * useWindowTransition.
	 ********************************************************/

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {name, tag, transitionProps} = useWindowTransition(props)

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

	.origam-transition--window-x-reverse-translate {
		&-enter-active {
			transition-duration: var(--origam-transition--window-x-reverse-translate-enter-active---transition-duration);
			transition-timing-function: var(--origam-transition--window-x-reverse-translate-enter-active---transition-timing-function);
		}

		&-leave-active {
			transition-duration: var(--origam-transition--window-x-reverse-translate-leave-active---transition-duration);
			transition-timing-function: var(--origam-transition--window-x-reverse-translate-leave-active---transition-timing-function);
		}

		&-leave-from,
		&-leave-to {
			position: absolute !important;
			top: 0;
			width: 100%;
		}

		&-enter-from {
			transform: translateX(-100%);
		}

		&-leave-to {
			transform: translateX(100%);
		}

		@include ds.ds-reduced-motion {
			&-enter-active,
			&-leave-active {
				transition-duration: 0.01ms !important;
			}
		}

	}
</style>

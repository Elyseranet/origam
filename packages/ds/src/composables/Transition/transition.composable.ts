import { computed } from 'vue'
import type { ITransitionProps } from '../../interfaces/Transition/transition.interface'

/*********************************************************
 * useTransition
 *
 * @description
 * Base transition-name resolver: turns the `disabled` prop into an
 * empty transition name so the `<transition>` / `<transition-group>`
 * wrapper effectively no-ops without the consumer having to branch.
 * `useCssTransition` and `useWindowTransition` both delegate to this
 * hook rather than duplicating the disabled/name derivation.
 *
 * @example
 * ```ts
 * import { useTransition } from 'origam/composables'
 *
 * // `props` stands for the props of the component being set up (ITransitionProps).
 *
 * // Base of useCssTransition / useWindowTransition. `name` is '' while
 * // props.disabled is true, so the transition classes are never applied.
 * const { name, isDisabled } = useTransition(props)
 * ```
 ********************************************************/
export function useTransition (props: ITransitionProps) {

    const isDisabled = computed(() => {
        return props.disabled
    })
    const transitionName = computed(() => {
        return isDisabled.value ? '' : props.name
    })

    return {name: transitionName, isDisabled}
}

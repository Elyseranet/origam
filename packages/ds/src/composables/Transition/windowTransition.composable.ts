import type { Component } from 'vue'
import { computed, inject, nextTick, shallowRef, Transition, TransitionGroup } from 'vue'
import { ORIGAM_WINDOW_KEY } from '../../consts/Window/window.const'
import type { ITransitionProps } from '../../interfaces/Transition/transition.interface'
import { convertToUnit } from '../../utils/Commons/commons.util'
import { useTransition } from './transition.composable'

/*********************************************************
 * useWindowTransition
 *
 * @description
 * Height-tracking transition wiring for a windowed container (e.g. a
 * multi-step form / carousel) — measures and freezes the container
 * height across the transition so intermediate steps don't jump.
 * Delegates the disabled/name resolution to `useTransition` rather
 * than duplicating it. `useCssTransition` is the CSS-only sibling of
 * this hook and lives in its own file.
 *
 * @example
 * ```ts
 * import { useWindowTransition } from 'origam/composables'
 *
 * // `props` stands for the props of the component being set up (ITransitionProps).
 *
 * // Same contract as useCssTransition, for the slides of a window: when a
 * // parent window is injected it also pins the container height during the swap.
 * const { name, tag, transitionProps } = useWindowTransition(props)
 * ```
 *
 * @param props Transition props.
 ********************************************************/
export function useWindowTransition (props: ITransitionProps) {

    const {name, isDisabled} = useTransition(props)

    const tag = computed<Component>(() => props.group ? TransitionGroup : Transition)

    const window = inject(ORIGAM_WINDOW_KEY)

    const isTransitioning = shallowRef(false)

    const handleAfterTransition = () => {
        if (!isTransitioning.value || !window) {
            return
        }

        isTransitioning.value = false
        if (window.transitionCount.value > 0) {
            window.transitionCount.value -= 1

            /*********************************************************
             * Last transition over
             *
             * @description
             * The container goes back to its own height.
             ********************************************************/
            if (window.transitionCount.value === 0) {
                window.transitionHeight.value = undefined
            }
        }
    }

    const handleBeforeTransition = () => {
        if (isTransitioning.value || !window) {
            return
        }

        isTransitioning.value = true

        if (window.transitionCount.value === 0) {
            /*********************************************************
             * Starting height
             *
             * @description
             * Needed to animate the height of the container.
             ********************************************************/
            window.transitionHeight.value = convertToUnit(window.rootRef.value?.clientHeight)
        }

        window.transitionCount.value += 1
    }

    const handleTransitionCancelled = () => {
        handleAfterTransition()
    }

    const handleEnterTransition = (el: Element) => {
        if (!isTransitioning.value) {
            return
        }

        nextTick(() => {
            /*********************************************************
             * Cancelled
             *
             * @description
             * No height is set without a running transition.
             ********************************************************/
            if (!isTransitioning.value || !window) {
                return
            }

            window.transitionHeight.value = convertToUnit(el.clientHeight)
        })
    }

    const transitionProps = computed(() => {
        const bind: { [key: string]: unknown } = {
            css: !isDisabled.value
        }

        /*********************************************************
         * Liaison de `mode`
         *
         * @description
         * ⛔ Meme inversion que dans `useCssTransition`, corrigee en meme
         * temps : la condition etait `if (props.group)`. `mode` n'est
         * declare que sur `Transition` (enfant unique), jamais sur
         * `TransitionGroup` — et `tag` rend `TransitionGroup` precisement
         * quand `group` est vrai. La prop n'etait donc liee que la ou elle
         * ne peut rien faire.
         *
         * @description
         * `mode` est RETIRE de l'objet (pas mis a `undefined`) sur le chemin
         * `group`, sans quoi Vue avertit « Extraneous non-props attributes »
         * sur `TransitionGroup`. Forme identique a `OrigamExpandX` /
         * `OrigamExpandY`. Issue #550, critere C7.
         ********************************************************/
        if (!props.group) {
            bind.mode = props.mode
        }

        /*********************************************************
         * Liaison des hooks JS
         *
         * @description
         * ⛔ Cette liaison etait gardee par `if (isDisabled.value)` — donc les
         * hooks ne s'attachaient QUE lorsque la transition etait DESACTIVEE,
         * c'est-a-dire quand il n'y a plus rien a animer. En usage normal ils
         * ne partaient jamais, et les props qu'ils consomment etaient mortes.
         *
         * @description
         * Les hooks de CE composable font du suivi de HAUTEUR — ils mesurent et
         * figent la boite du conteneur pendant la transition pour que les
         * etapes intermediaires ne sautent pas. La condition externe
         * n'ajoutait aucune protection, elle inversait le contrat.
         *
         * @description
         * ⛔ NE PAS confondre avec `useCssTransition`, dont les hooks portent
         * `origin`, `leaveAbsolute` et `hideOnLeave`. Une version anterieure de
         * ce commentaire attribuait ces trois props a CE composable : c'etait
         * faux, il ne les lit nulle part. Les composants qui passent par
         * `useWindowTransition` ne doivent donc pas les declarer.
         *
         * @description
         * La liaison est donc inconditionnelle. Le chemin desactive garde
         * exactement le comportement qu'il avait — c'est le chemin ACTIF qui
         * cesse d'ignorer ses props. Issue #549.
         ********************************************************/
        bind.onBeforeEnter = handleBeforeTransition
        bind.onAfterEnter = handleAfterTransition
        bind.onEnterCancelled = handleTransitionCancelled
        bind.onBeforeLeave = handleBeforeTransition
        bind.onAfterLeave = handleAfterTransition
        bind.onLeaveCancelled = handleTransitionCancelled
        bind.onEnter = handleEnterTransition

        return bind
    })

    return {tag, name, isDisabled, transitionProps}
}

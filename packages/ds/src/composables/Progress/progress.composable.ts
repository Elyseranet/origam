import { useIntersectionObserver } from '../Commons/intersectionObserver.composable'
import { useMargin } from '../Commons/margin.composable'
import { usePadding } from '../Commons/padding.composable'
import { useVModel } from '../Commons/vModel.composable'

import type { IProgressTypeProps } from '../../interfaces/Progress/progress.interface'

import { int } from '../../utils/Commons/commons.util'

import { computed, useSlots } from 'vue'

/*********************************************************
 * useProgress
 *
 * @description
 * Shared base of `<origam-progress-linear>` and `<origam-progress-circular>`: normalises the
 * value to a percentage, resolves thickness and maximum, and composes the root classes and
 * styles.
 *
 * Socle partage par `<origam-progress-linear>` et
 * `<origam-progress-circular>` : normalise la valeur, resout l'epaisseur et
 * le maximum, et compose les classes et styles de la racine. Retourne
 * `{ progressClasses, progressStyles, normalizedValue, thickness, max,
 * progress, hasContent }`.
 *
 * @description
 * `normalizedValue` ramene toujours a un POURCENTAGE (`value / max * 100`),
 * quel que soit le `max` du consommateur — les deux implementations
 * raisonnent ensuite sur la meme echelle, l'une en largeur, l'autre en arc.
 *
 * @description
 * ⛔ La classe `--visible` est pilotee par un `IntersectionObserver`, pas par
 * une prop : une barre hors de l'ecran n'anime pas. Consequence a connaitre
 * en test — hors d'un vrai navigateur l'observateur ne se declenche pas, donc
 * la classe reste absente et ce n'est pas un defaut du composant.
 *
 * @example
 * ```ts
 * import { useProgress } from 'origam/composables'
 *
 * // `props` stands for the props of the component being set up (IProgressTypeProps).
 *
 * // Props: modelValue, max, thickness, indeterminate, active, striped, absolute...
 * const { progressClasses, progressStyles, normalizedValue, thickness } = useProgress(props)
 * // normalizedValue.value is the percentage (0 to 100) of modelValue over max.
 * ```
 ********************************************************/
export function useProgress (props: IProgressTypeProps) {
    const progress = useVModel(props, 'modelValue')
    const slots = useSlots()
    const {isIntersecting} = useIntersectionObserver()
    const {paddingClasses, paddingStyles} = usePadding(props)
    const {marginClasses, marginStyles} = useMargin(props)

    const thickness = computed(() => {
        return Number(props.thickness)
    })
    const max = computed(() => int(props.max as string))
    const normalizedValue = computed(() => {
        return parseFloat(progress.value as string) / max.value * 100
    })
    const hasContent = computed(() => {
        return slots.default
    })

    const progressClasses = computed(() => {
        return [
            'origam-progress',
            {
                'origam-progress--indeterminate': props.indeterminate,
                'origam-progress--visible': isIntersecting.value,
                'origam-progress--active': props.active,
                'origam-progress--striped': props.striped,
                'origam-progress--absolute': props.absolute
            },
            paddingClasses.value,
            marginClasses.value
        ]
    })

    const progressStyles = computed(() => {
        return [
            paddingStyles.value,
            marginStyles.value
        ]
    })

    return {progressClasses, progressStyles, normalizedValue, thickness, max, progress, hasContent}
}

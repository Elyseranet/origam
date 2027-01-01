import { onBeforeMount, watchEffect } from 'vue'

import { warnUnsupportedProp } from '../../utils/Commons/color.util'

/*********************************************************
 * useUnsupportedProp
 *
 * @description
 * Warns once, in development only, that a prop a component declares has no effect on it. It
 * serves the whole catalogue; the Chart family was its first consumer.
 *
 * Avertit, une fois et en developpement seulement, qu'une prop declaree par un
 * composant n'a aucun effet sur lui. Sert tout le catalogue ; la famille Chart
 * en fut le premier consommateur.
 *
 * @description
 * ⛔ Pourquoi avertir plutot que retirer. Ces props sont exposees dans les
 * stories, parfois documentees : les supprimer casserait la story et le type
 * d'un consommateur, pour une prop qui ne faisait deja rien. Les cabler a un
 * comportement invente serait pire encore. L'avertissement dit la verite sans
 * rien casser, et il porte la RAISON — un « prop non supportee » nu obligerait
 * le lecteur a aller lire le source.
 *
 * @description
 * ⛔ Le predicat doit comparer au DEFAUT REEL de la prop, pas a `undefined`.
 * `props.x !== undefined` est toujours vrai des que `withDefaults` fixe une
 * valeur, et l'avertissement partirait a chaque montage — mesure sur la
 * famille Chart, ou `animated: false` et `animationDuration: 600` criaient
 * sans arret. Un avertissement permanent est ignore en deux jours.
 *
 * @description
 * Effet de bord utile : lire la prop dans le predicat la rend CONSOMMEE au
 * sens du garde `unconsumed-props`. La surface cesse donc d'etre comptee
 * morte, ce qui est exact — elle est desormais surveillee, pas ignoree.
 *
 * @description
 * #1483 — l'evaluation attend `onBeforeMount` : setup() s'execute AVANT le
 * `beforeCreate` ou le resolveur de theme (ADR-005) ecrit `instance.props`,
 * donc une valeur posee par `theme.components` n'y serait jamais vue.
 *
 * @param component Component name shown in the warning.
 * @param prop Name of the prop that has no effect.
 * @param reason Why the prop has no effect.
 * @param isPassed Returns whether the prop was passed.
 ********************************************************/
export function useUnsupportedProp (
    component: string,
    prop: string,
    reason: string,
    isPassed: () => boolean,
): void {
    onBeforeMount(() => {
        watchEffect(() => {
            if (isPassed()) {
                warnUnsupportedProp(component, prop, reason)
            }
        })
    })
}

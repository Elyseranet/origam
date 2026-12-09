import type { TStateName } from '../../types/Commons/state-flag.type'

/*********************************************************
 * STATE_FLAG_CLASS_SUFFIX
 *
 * @description
 * Suffixe de la classe `{name}--{suffix}` emise quand l'etat est engage.
 * `focus` emet `--focused` : c'est la classe que cible le SCSS des champs.
 ********************************************************/
export const STATE_FLAG_CLASS_SUFFIX: Record<TStateName, string> = {
    hover: 'hover',
    active: 'active',
    focus: 'focused'
}

import type { IFieldProps } from '../../interfaces/Field/field.interface'

import type { TVariantInput } from '../../types/Commons/variant.type'
import type { TVariantPresets } from '../../types/Commons/variant-preset.type'

/*********************************************************
 * FIELD_VARIANT_PRESETS
 *
 * @description
 * #1011, ADR-005 famille C — la part d'un variant de Field qu'une prop de
 * RACINE exprime : fond, ombre, rayon asymetrique. Rang le plus faible de la
 * chaine (site d'appel > theme > PRESET > `withDefaults`). Chaque valeur porte
 * la chaine `var()` de la regle CSS qu'elle remplace.
 *
 * @description
 * ⛔ CONVERSION PARTIELLE PAR CONSTRUCTION. Restent dans `OrigamField.vue`,
 * sous `--variant-*` :
 * - les pattes de l'encoche (`__outline--*`), le label flottant, le
 *   `display: none` de `plain` : des enfants BEM, aucune prop ne les vise ;
 * - `--origam-field---border-width` et `--border-opacity` : ce sont les
 *   planchers que lisent ces pattes. Une prop `border` directionnelle
 *   (`border="top"`) n'ecrit pas de largeur et compte sur eux ; en preset, la
 *   prop explicite les effacerait. L'opacite du trait n'a pas de prop ;
 * - le padding vertical de `solo` / `filled` : il vise `__input`.
 *
 * @description
 * `underlined` et `plain` ne peignent rien sur la racine : la regle de base
 * n'y met ni fond ni ombre, donc rien a annuler.
 ********************************************************/
export const FIELD_VARIANT_PRESETS: TVariantPresets<TVariantInput, IFieldProps> = {
    outlined: {
        bgColor: 'var(--origam-field---background-color, var(--origam-field---variant-outlined-background-color, transparent))'
    },
    filled: {
        bgColor: 'var(--origam-field--variant-filled---background-color, color-mix(in srgb, currentColor 12%, transparent))',
        rounded: 'var(--origam-field--variant-filled---border-radius, var(--origam-field---border-radius, 8px) var(--origam-field---border-radius, 8px) 0 0)'
    },
    solo: {
        elevation: 'var(--origam-field--variant-solo---box-shadow, var(--origam-shadow---sm))'
    },
    underlined: {},
    plain: {}
}

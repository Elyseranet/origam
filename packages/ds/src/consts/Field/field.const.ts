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

/*********************************************************
 * Default field icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const FIELD_CLOSE_CIRCLE_OUTLINE_ICON = 'M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2C6.47,2 2,6.47 2,12C2,17.53 6.47,22 12,22C17.53,22 22,17.53 22,12C22,6.47 17.53,2 12,2M14.59,8L12,10.59L9.41,8L8,9.41L10.59,12L8,14.59L9.41,16L12,13.41L14.59,16L16,14.59L13.41,12L16,9.41L14.59,8Z'

import type { IFieldProps } from '../../interfaces/Commons/field.interface'

import type { TVariantInput } from '../../types/Commons/variant.type'
import type { TVariantPresets } from '../../types/Commons/variant-preset.type'

/*********************************************************
 * FIELD_VARIANT_PRESETS
 *
 * @description
 * Background, shadow and radius applied by each `variant` of Field.
 * A prop passed by you or by a theme wins over the preset.
 *
 * @remarks
 * Lowest rank: call site > theme > preset > `withDefaults`. Partial by
 * construction; `OrigamField.vue` keeps under `--variant-*`: the outline
 * legs, floating label and `plain`'s `display: none` (BEM children no prop
 * targets), the border width and opacity (floors those legs read, which a
 * directional `border` relies on and a preset prop would erase; opacity has
 * no prop) and the vertical padding of `solo` / `filled` on `__input`.
 * `underlined` and `plain` paint nothing on the root.
 ********************************************************/
export const FIELD_VARIANT_PRESETS: TVariantPresets<TVariantInput, IFieldProps> = {
    /*********************************************************
     * outlined
     *
     * @description
     * Props for an outlined field: its background, transparent by default.
     ********************************************************/
    outlined: {
        bgColor: 'var(--origam-field---background-color, var(--origam-field---variant-outlined-background-color, transparent))'
    },
    /*********************************************************
     * filled
     *
     * @description
     * Props for a filled field: tinted background with rounded top corners.
     ********************************************************/
    filled: {
        bgColor: 'var(--origam-field--variant-filled---background-color, color-mix(in srgb, currentColor 12%, transparent))',
        rounded: 'var(--origam-field--variant-filled---border-radius, var(--origam-field---border-radius, 8px) var(--origam-field---border-radius, 8px) 0 0)'
    },
    /*********************************************************
     * solo
     *
     * @description
     * Props for a solo field: drop shadow.
     ********************************************************/
    solo: {
        elevation: 'var(--origam-field--variant-solo---box-shadow, var(--origam-shadow---sm))'
    },
    /*********************************************************
     * underlined
     *
     * @description
     * Props for an underlined field: none.
     ********************************************************/
    underlined: {},
    /*********************************************************
     * plain
     *
     * @description
     * Props for a plain field: none.
     ********************************************************/
    plain: {}
}

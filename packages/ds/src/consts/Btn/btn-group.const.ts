import type { IBtnGroupProps } from '../../interfaces/Btn/btn-group.interface'

import type { TVariant } from '../../types/Commons/variant.type'
import type { TVariantPresets } from '../../types/Commons/variant-preset.type'

/*********************************************************
 * BTN_GROUP_VARIANT_PRESETS
 *
 * @description
 * ADR-005, #1027 — meme principe que `BTN_VARIANT_PRESETS`, sur la surface
 * unique du groupe. Il lit les jetons `--origam-btn---*` : un groupe se lit
 * comme un seul bouton. Pas d'etat ici, le groupe ne se survole pas ; son
 * voile `ghost` est a 12 %, celui du bouton a 10 % (#1758 n'a touche que
 * le bouton).
 ********************************************************/
export const BTN_GROUP_VARIANT_PRESETS: TVariantPresets<TVariant, IBtnGroupProps> = {
    /*********************************************************
     * flat
     *
     * @description
     * Props for a flat group: none.
     ********************************************************/
    flat: {},
    /*********************************************************
     * text
     *
     * @description
     * Props for a text group: transparent background.
     ********************************************************/
    text: { bgColor: 'transparent' },
    /*********************************************************
     * elevated
     *
     * @description
     * Props for an elevated group: button shadow.
     ********************************************************/
    elevated: { elevation: 'var(--origam-btn---box-shadow-elevated, var(--origam-shadow---md))' },
    /*********************************************************
     * tonal
     *
     * @description
     * Props for a tonal group: soft overlay background.
     ********************************************************/
    tonal: { bgColor: 'var(--origam-btn---background-color-tonal, var(--origam-color__surface---overlay))' },
    /*********************************************************
     * outlined
     *
     * @description
     * Props for an outlined group: transparent background and a solid border.
     ********************************************************/
    outlined: {
        bgColor: 'transparent',
        border: 'var(--origam-btn---border-width-outlined,1px) solid',
        borderColor: 'var(--origam-btn---border-color, currentColor)'
    },
    /*********************************************************
     * plain
     *
     * @description
     * Props for a plain group: transparent background.
     ********************************************************/
    plain: { bgColor: 'transparent' },
    /*********************************************************
     * ghost
     *
     * @description
     * Props for a ghost group: translucent tinted background, border, glow shadow and backdrop blur.
     ********************************************************/
    ghost: {
        bgColor: 'var(--origam-btn---background-color-ghost, color-mix(in srgb, currentColor 12%, transparent))',
        border: 'var(--origam-btn---border-width-ghost,1px) solid',
        borderColor: 'var(--origam-btn---border-color-ghost, color-mix(in srgb, currentColor 24%, transparent))',
        elevation: 'var(--origam-btn---box-shadow-ghost, 0 0 0 1px color-mix(in srgb, currentColor 18%, transparent), 0 4px 18px 0 color-mix(in srgb, currentColor 28%, transparent), 0 1px 0 0 color-mix(in srgb, white 35%, transparent) inset)',
        backdropFilter: 'var(--origam-btn---backdrop-filter-ghost, blur(8px))'
    }
}

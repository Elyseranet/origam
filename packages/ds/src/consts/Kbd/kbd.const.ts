import type { IKbdProps } from '../../interfaces/Kbd/kbd.interface'
import type { TVariantPresets } from '../../types/Commons/variant-preset.type'
import type { TKbdVariant } from '../../types/Kbd/kbd.type'

/*********************************************************
 * KBD_VARIANT_PRESETS
 *
 * @description
 * Props applied by each `variant` of Kbd. A prop passed by you or by
 * a theme wins over the preset.
 ********************************************************/
export const KBD_VARIANT_PRESETS: TVariantPresets<TKbdVariant, IKbdProps> = {
    outlined: {
        bgColor: 'var(--origam-kbd--outlined---background-color, var(--origam-color__surface---raised, #fff))',
        elevation: '0 1px 0 0 color-mix(in srgb, currentColor 12%, transparent), inset 0 1px 0 0 color-mix(in srgb, white 50%, transparent)'
    },
    filled: {
        bgColor: 'var(--origam-kbd__filled---background-color, var(--origam-color__surface---overlay, #f5f5f5))',
        elevation: '0 1px 2px 0 color-mix(in srgb, currentColor 18%, transparent), inset 0 1px 0 0 color-mix(in srgb, white 60%, transparent)'
    },
    tonal: {
        bgColor: 'var(--origam-kbd__tonal---background-color, color-mix(in srgb, currentColor 8%, transparent))',
        border: 'none',
        borderColor: 'transparent',
        elevation: 'none'
    }
}

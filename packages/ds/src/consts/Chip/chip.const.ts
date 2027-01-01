import type { IChipProps } from '../../interfaces/Chip/chip.interface'

import type { TChipVariant } from '../../types/Chip/chip.type'
import type { TVariantPresets } from '../../types/Commons/variant-preset.type'

/*********************************************************
 * CHIP_VARIANT_PRESETS
 *
 * @description
 * Props applied by each `variant` of Chip. A prop passed by you or
 * by a theme wins over the preset.
 ********************************************************/
export const CHIP_VARIANT_PRESETS: TVariantPresets<TChipVariant, IChipProps> = {
    flat: {
        borderColor: 'transparent'
    },
    tonal: {
        tonal: true,
        borderColor: 'transparent'
    },
    outlined: {
        bgColor: 'var(--origam-chip--outlined---background-color, transparent)',
        border: 'var(--origam-chip---border-width-outlined,1px) solid'
    },
    text: {
        bgColor: 'transparent',
        borderColor: 'transparent'
    },
    status: {
        fontFamily: 'var(--origam-font__family---mono, monospace)',
        fontSize: 'var(--origam-chip---font-size-xs, 0.625rem)',
        letterSpacing: 'var(--origam-font__letterSpacing---widest, 0.0893em)',
        textTransform: 'uppercase'
    }
}

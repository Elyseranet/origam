import type { IChipProps } from '../../interfaces/Chip/chip.interface'

import type { TChipVariant } from '../../types/Chip/chip.type'
import type { TVariantPresets } from '../../types/Commons/variant-preset.type'

/*********************************************************
 * CHIP_VARIANT_PRESETS
 *
 * @description
 * #1116 — a Chip variant is a props preset (ADR-005), at the weakest rank
 * (call site > theme > PRESET > `withDefaults`). Chip has no `withDefaults`
 * variant: without one, nothing here applies.
 *
 * @description
 * `flat`, `tonal` and `text` hide the border with a transparent colour, not a
 * zero width: the width belongs to the theme (`border: true` in the baseline)
 * and the box keeps the same size across variants. `outlined` sets no border
 * colour, so the chip's own token (and a brand's) keeps painting it.
 *
 * @description
 * `status` is typography only: `size` is pinned by the baseline theme, so the
 * small size is carried by `fontSize`.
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

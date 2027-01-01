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

/*********************************************************
 * Default chip icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const CHIP_CHECK_ICON = 'M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z'
export const CHIP_CLOSE_CIRCLE_OUTLINE_ICON = 'M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2C6.47,2 2,6.47 2,12C2,17.53 6.47,22 12,22C17.53,22 22,17.53 22,12C22,6.47 17.53,2 12,2M14.59,8L12,10.59L9.41,8L8,9.41L10.59,12L8,14.59L9.41,16L12,13.41L14.59,16L16,14.59L13.41,12L16,9.41L14.59,8Z'

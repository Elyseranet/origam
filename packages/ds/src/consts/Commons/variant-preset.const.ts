import type { TVariantPresetRegistry } from '../../types/Commons/variant-preset.type'
import { BLOCKQUOTE_VARIANT_PRESETS } from '../Blockquote/blockquote.const'
import { BTN_GROUP_VARIANT_PRESETS } from '../Btn/btn-group.const'
import { BTN_VARIANT_PRESETS } from '../Btn/btn.const'
import { CHIP_VARIANT_PRESETS } from '../Chip/chip.const'
import { FIELD_VARIANT_PRESETS } from '../Field/field.const'
import { KBD_VARIANT_PRESETS } from '../Kbd/kbd.const'

/*********************************************************
 * VARIANT_PROP_KEY
 *
 * @description
 * Name of the prop that selects a variant preset.
 *
 * @remarks
 * Also the anti-recursion guard: the getter installed on a prop reads
 * `props.variant` to pick the entry, so a preset never sets `variant` and
 * `patchThemedPropSlot` skips that key on the preset channel.
 ********************************************************/
export const VARIANT_PROP_KEY = 'variant'

/*********************************************************
 * THEME_VARIANTS_KEY
 *
 * @description
 * Reserved key of the component defaults holding the `variants` of
 * the active theme.
 *
 * @remarks
 * It lives in the same map as the theme's `components`, so a brand switch or
 * an `<OrigamThemeProvider>` sub-tree swaps both together.
 ********************************************************/
export const THEME_VARIANTS_KEY = 'variants'

/*********************************************************
 * VARIANT_PRESETS
 *
 * @description
 * Variant presets shipped with the library, by component name. A
 * theme can override them through its `variants` key.
 *
 * @remarks
 * A theme overrides these, it does not constitute them. Only what a prop on
 * the painted element can express goes in a preset: what targets BEM
 * children or a CSS state stays in SCSS (see the notes on each table). `npm
 * run audit:kbd-preset` and `audit:btn-preset` in `@origam/tests` compare
 * computed styles across themes and modes.
 ********************************************************/
export const VARIANT_PRESETS: TVariantPresetRegistry = {
    /*********************************************************
     * 'origam-blockquote'
     *
     * @description
     * Variant presets of `OrigamBlockquote`.
     ********************************************************/
    'origam-blockquote': BLOCKQUOTE_VARIANT_PRESETS,
    /*********************************************************
     * 'origam-btn'
     *
     * @description
     * Variant presets of `OrigamBtn`.
     ********************************************************/
    'origam-btn': BTN_VARIANT_PRESETS,
    /*********************************************************
     * 'origam-btn-group'
     *
     * @description
     * Variant presets of `OrigamBtnGroup`.
     ********************************************************/
    'origam-btn-group': BTN_GROUP_VARIANT_PRESETS,
    /*********************************************************
     * 'origam-chip'
     *
     * @description
     * Variant presets of `OrigamChip`.
     ********************************************************/
    'origam-chip': CHIP_VARIANT_PRESETS,
    /*********************************************************
     * 'origam-field'
     *
     * @description
     * Variant presets of `OrigamField`.
     ********************************************************/
    'origam-field': FIELD_VARIANT_PRESETS,
    /*********************************************************
     * 'origam-kbd'
     *
     * @description
     * Variant presets of `OrigamKbd`.
     ********************************************************/
    'origam-kbd': KBD_VARIANT_PRESETS
}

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
 ********************************************************/
export const VARIANT_PROP_KEY = 'variant'

/*********************************************************
 * THEME_VARIANTS_KEY
 *
 * @description
 * Reserved key of the component defaults holding the `variants` of
 * the active theme.
 ********************************************************/
export const THEME_VARIANTS_KEY = 'variants'

/*********************************************************
 * PRESET_DECLARATION_PROPS
 *
 * @description
 * Maps each CSS property a variant preset can paint to the prop that
 * carries it.
 ********************************************************/
export const PRESET_DECLARATION_PROPS: Readonly<Record<string, string>> = {
    'background-color': 'bgColor',
    'color': 'color',
    'border-width': 'border',
    'border-style': 'border',
    'border-color': 'borderColor',
    'border-radius': 'rounded',
    'box-shadow': 'elevation',
    'opacity': 'opacity',
    'backdrop-filter': 'backdropFilter',
    'font-weight': 'fontWeight',
    'font-family': 'fontFamily',
    'font-size': 'fontSize',
    'letter-spacing': 'letterSpacing',
    'text-transform': 'textTransform'
}

/*********************************************************
 * VARIANT_PRESETS
 *
 * @description
 * Variant presets shipped with the library, by component name. A
 * theme can override them through its `variants` key.
 ********************************************************/
export const VARIANT_PRESETS: TVariantPresetRegistry = {
    'origam-blockquote': BLOCKQUOTE_VARIANT_PRESETS,
    'origam-btn': BTN_VARIANT_PRESETS,
    'origam-btn-group': BTN_GROUP_VARIANT_PRESETS,
    'origam-chip': CHIP_VARIANT_PRESETS,
    'origam-field': FIELD_VARIANT_PRESETS,
    'origam-kbd': KBD_VARIANT_PRESETS
}

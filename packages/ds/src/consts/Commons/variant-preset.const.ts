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
 * PRESET_DECLARATION_PROPS
 *
 * @description
 * Maps each CSS property a variant preset can paint to the prop that
 * carries it.
 *
 * @remarks
 * Read by `useVariantPreset`.
 ********************************************************/
export const PRESET_DECLARATION_PROPS: Readonly<Record<string, string>> = {
    /*********************************************************
     * 'background-color'
     *
     * @description
     * The CSS background-color property is carried by the bgColor prop.
     ********************************************************/
    'background-color': 'bgColor',
    /*********************************************************
     * 'color'
     *
     * @description
     * The CSS color property is carried by the color prop.
     ********************************************************/
    'color': 'color',
    /*********************************************************
     * 'border-width'
     *
     * @description
     * The CSS border-width property is carried by the border prop.
     ********************************************************/
    'border-width': 'border',
    /*********************************************************
     * 'border-style'
     *
     * @description
     * The CSS border-style property is carried by the border prop.
     ********************************************************/
    'border-style': 'border',
    /*********************************************************
     * 'border-color'
     *
     * @description
     * The CSS border-color property is carried by the borderColor prop.
     ********************************************************/
    'border-color': 'borderColor',
    /*********************************************************
     * 'border-radius'
     *
     * @description
     * The CSS border-radius property is carried by the rounded prop.
     ********************************************************/
    'border-radius': 'rounded',
    /*********************************************************
     * 'box-shadow'
     *
     * @description
     * The CSS box-shadow property is carried by the elevation prop.
     ********************************************************/
    'box-shadow': 'elevation',
    /*********************************************************
     * 'opacity'
     *
     * @description
     * The CSS opacity property is carried by the opacity prop.
     ********************************************************/
    'opacity': 'opacity',
    /*********************************************************
     * 'backdrop-filter'
     *
     * @description
     * The CSS backdrop-filter property is carried by the backdropFilter prop.
     ********************************************************/
    'backdrop-filter': 'backdropFilter',
    /*********************************************************
     * 'font-weight'
     *
     * @description
     * The CSS font-weight property is carried by the fontWeight prop.
     ********************************************************/
    'font-weight': 'fontWeight',
    /*********************************************************
     * 'font-family'
     *
     * @description
     * The CSS font-family property is carried by the fontFamily prop.
     ********************************************************/
    'font-family': 'fontFamily',
    /*********************************************************
     * 'font-size'
     *
     * @description
     * The CSS font-size property is carried by the fontSize prop.
     ********************************************************/
    'font-size': 'fontSize',
    /*********************************************************
     * 'letter-spacing'
     *
     * @description
     * The CSS letter-spacing property is carried by the letterSpacing prop.
     ********************************************************/
    'letter-spacing': 'letterSpacing',
    /*********************************************************
     * 'text-transform'
     *
     * @description
     * The CSS text-transform property is carried by the textTransform prop.
     ********************************************************/
    'text-transform': 'textTransform'
}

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
     * Variant presets of the origam-blockquote component.
     ********************************************************/
    'origam-blockquote': BLOCKQUOTE_VARIANT_PRESETS,
    /*********************************************************
     * 'origam-btn'
     *
     * @description
     * Variant presets of the origam-btn component.
     ********************************************************/
    'origam-btn': BTN_VARIANT_PRESETS,
    /*********************************************************
     * 'origam-btn-group'
     *
     * @description
     * Variant presets of the origam-btn-group component.
     ********************************************************/
    'origam-btn-group': BTN_GROUP_VARIANT_PRESETS,
    /*********************************************************
     * 'origam-chip'
     *
     * @description
     * Variant presets of the origam-chip component.
     ********************************************************/
    'origam-chip': CHIP_VARIANT_PRESETS,
    /*********************************************************
     * 'origam-field'
     *
     * @description
     * Variant presets of the origam-field component.
     ********************************************************/
    'origam-field': FIELD_VARIANT_PRESETS,
    /*********************************************************
     * 'origam-kbd'
     *
     * @description
     * Variant presets of the origam-kbd component.
     ********************************************************/
    'origam-kbd': KBD_VARIANT_PRESETS
}

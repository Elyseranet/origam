/*********************************************************
 * PRESET_DECLARATION_PROPS
 *
 * @description
 * Maps each CSS property a variant preset can paint to the prop that
 * carries it.
 *
 * @remarks
 * Read by `useVariantPreset`.
 *
 * @remarks
 * ⛔ Not in `variant-preset.const`: in lite mode the CSS tokens follow a component's
 * imports, so a lone `OrigamBtn` used to load the Blockquote, Chip, Field and Kbd
 * tokens (#2081).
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

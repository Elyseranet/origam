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

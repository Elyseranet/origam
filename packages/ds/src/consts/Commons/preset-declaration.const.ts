/*********************************************************
 * PRESET_DECLARATION_PROPS
 *
 * @description
 * Pour chaque propriete CSS qu'un preset peut peindre, la prop qui la porte.
 * Lu par `useVariantPreset`.
 *
 * @description
 * ⛔ Hors de `variant-preset.const` : en mode lite, les jetons CSS suivent les
 * imports d'un composant. Dans le meme fichier, un simple `OrigamBtn` chargeait
 * les jetons de Blockquote, Chip, Field et Kbd (#2081).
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

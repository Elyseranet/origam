import type { TFontFamilyValue } from '../../types/Commons/font-family.type'
import type { TFontSizeValue } from '../../types/Commons/font-size.type'
import type { TFontWeightValue } from '../../types/Commons/font-weight.type'
import type { TLetterSpacingValue } from '../../types/Commons/letter-spacing.type'
import type { TLineHeightValue } from '../../types/Commons/line-height.type'
import type { TTextTransform } from '../../types/Commons/text-transform.type'

/**
 * Cross-cutting typography surface — the font equivalent of
 * `IColorProps` / `IBorderProps` / `IMarginProps`. Every prop is optional
 * and resolves to the matching component CSS variable via `useTypography`.
 * When a prop is unset the component keeps its theme value (no override
 * emitted).
 *
 * The first FIVE props are primitive font token KEYS, wrapped into
 * `var(--origam-font__{group}---{value})`. `fontStyle` and `textTransform`
 * are PASSTHROUGHS: CSS keywords emitted verbatim, because neither
 * `font-style` nor `text-transform` has a design scale — see their notes below.
 *
 * | Prop            | CSS property      | Primitive token group        |
 * |-----------------|-------------------|------------------------------|
 * | `fontFamily`    | `font-family`     | `--origam-font__family---*`        |
 * | `fontSize`      | `font-size`       | `--origam-font__size---*`          |
 * | `fontWeight`    | `font-weight`     | `--origam-font__weight---*`        |
 * | `lineHeight`    | `line-height`     | `--origam-font__lineHeight---*`    |
 * | `letterSpacing` | `letter-spacing`  | `--origam-font__letterSpacing---*` |
 * | `fontStyle`     | `font-style`      | *none — passthrough, see below*    |
 * | `textTransform` | `text-transform`  | *none — passthrough, see below*    |
 *
 * Collision-free names by design: `fontSize` / `fontWeight` / `fontFamily`
 * (not `size` / `weight` / `family`) so the surface composes with
 * `ISizeProps.size` on Btn / Chip / Avatar / Kbd without clashing.
 */
export interface ITypographyProps {
    /**
     * Font family token. Maps to `--origam-font__family---{fontFamily}`
     * (sans · mono · serif · display).
     * When unset, the component keeps its theme font-family.
     */
    fontFamily?: TFontFamilyValue
    /*********************************************************
     * fontSize
     *
     * @description
     * Font size: a token step (`xs` to `5xl`) or any CSS length. When unset, the
     * component keeps its theme and density size.
     ********************************************************/
    fontSize?: TFontSizeValue
    /**
     * Font weight token. Maps to `--origam-font__weight---{fontWeight}`
     * (regular 400 · medium 500 · semibold 600 · bold 700 · extrabold 800 · black 900).
     * When unset, the component keeps its theme font-weight.
     */
    fontWeight?: TFontWeightValue
    /**
     * Line-height token. Maps to `--origam-font__lineHeight---{lineHeight}`
     * (none 1 · tight 1.25 · snug 1.375 · normal 1.5 · relaxed 1.625 · loose 2).
     * When unset, the component keeps its theme line-height.
     */
    lineHeight?: TLineHeightValue
    /**
     * Letter-spacing token. Maps to `--origam-font__letterSpacing---{letterSpacing}`
     * (tight -0.025em · normal 0em · wide 0.0094em · wider 0.0125em · widest 0.0893em).
     * When unset, the component keeps its theme letter-spacing.
     */
    letterSpacing?: TLetterSpacingValue
    /*********************************************************
     * fontStyle
     *
     * @description
     * CSS `font-style` keyword, such as `italic`, applied as is.
     *
     * @remarks
     * A passthrough, not a token key: `italic`, `normal` and `oblique`
     * are CSS keywords and no `--origam-font__style---*` group exists.
     * Typed `string` like `IBorderProps.borderStyle`, so `oblique 10deg`
     * is allowed. It paints only if the component reads the generic
     * `--origam-{prefix}---font-style`: a state-modifier variable such
     * as the one of `OrigamBracketCompetitor` does not count.
     ********************************************************/
    fontStyle?: string
    /*********************************************************
     * textTransform
     *
     * @description
     * CSS `text-transform` keyword (`none`, `uppercase`, `lowercase`, `capitalize`).
     * Honoured by Chip, Title, TextMask and Blockquote.
     *
     * @remarks
     * Also a passthrough (a CSS keyword, not a scale). It paints only if
     * the component's SCSS reads `--origam-{prefix}---text-transform`:
     * do not add the prop to a component without wiring that and
     * checking it in a browser.
     ********************************************************/
    textTransform?: TTextTransform
}

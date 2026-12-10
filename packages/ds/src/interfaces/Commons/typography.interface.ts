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
    /**
     * Font size token. Maps to `--origam-font__size---{fontSize}`
     * (xs · sm · md · lg · xl · 2xl · 3xl · 4xl · 5xl). Any other value is a
     * free CSS length (`0.9375rem`) emitted verbatim — also settable from a
     * theme's `components` block (#1104).
     * When unset, the component keeps its theme / density font-size.
     */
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
     * Style de fonte, emis LITTERALEMENT dans
     * `--origam-{prefix}---font-style`. Seul membre PASSTHROUGH de cette
     * interface : les cinq autres props sont des cles de token que
     * `useTypography` enveloppe en `var(--origam-font__{groupe}---{valeur})`.
     *
     * @description
     * ⛔ POURQUOI PAS UN TOKEN. `italic` / `normal` / `oblique` sont des
     * MOTS-CLES CSS, pas les echelons d'une echelle de design : il n'existe
     * aucun groupe `--origam-font__style---*` dans `primitive.css` (verifie,
     * zero occurrence) et il n'en faut pas. Enveloppee, la valeur sortirait
     * en `var(--origam-font__style---italic)`, un nom que nulle feuille ne
     * declare — donc rien ne peindrait.
     *
     * @description
     * Type `string` volontairement large, par coherence avec
     * `IBorderProps.borderStyle` / `borderColor`, les deux autres
     * passthrough de mot-cle CSS des interfaces Commons. Laisse passer
     * `oblique 10deg`, qu'une union fermee rejetterait.
     *
     * @description
     * ⚠️ N'a d'EFFET que si la SCSS du composant lit le var GENERIQUE
     * `--origam-{prefix}---font-style`. Mesure a l'ajout : un seul composant
     * le fait — `OrigamBlockquote`
     * (`--origam-blockquote---resolved-font-style` retombe dessus).
     * @description
     * ⛔ `OrigamBracketCompetitor` ne compte PAS, et la nuance vaut d'etre
     * lue : il lit `--origam-bracket-competitor--pending---font-style`, un
     * var de MODIFICATEUR D'ETAT (double tiret `--pending---`), pas le
     * generique que `useTypography(props, 'bracket-competitor')` emet. La
     * prop y type-check et emet sa variable sans rien peindre — meme cas
     * que `fontFamily` sur Btn. Ne pas ajouter de regle SCSS pour lui
     * forcer un effet sans le signaler.
     ********************************************************/
    fontStyle?: string
    /*********************************************************
     * textTransform
     *
     * @description
     * Casse du texte (`none` · `uppercase` · `lowercase` · `capitalize`),
     * emise LITTERALEMENT dans `--origam-{prefix}---text-transform`.
     * Second membre PASSTHROUGH : `text-transform` est un mot-cle CSS, pas
     * un echelon d'echelle, et aucun groupe `--origam-font__textTransform---*`
     * n'existe.
     *
     * @description
     * ⚠️ N'a d'EFFET que si la SCSS du composant lit le var GENERIQUE
     * `--origam-{prefix}---text-transform`. Adoptants : `OrigamChip`, `OrigamTitle`, `OrigamTextMask`, `OrigamBlockquote`.
     * Ne pas ajouter la prop a un autre composant sans cabler sa SCSS ET
     * prouver l'effet en navigateur.
     ********************************************************/
    textTransform?: TTextTransform
}

import { BLOCK, INLINE, START_END } from '../../enums/Commons/anchor.enum'
import { BORDER_LOGICAL_AXIS, BORDER_STYLE } from '../../enums/Commons/border.enum'
import type { TBorderLogicalAxis, TBorderWidthKeyword } from '../../types/Commons/border.type'
import type { TLogicalSide } from '../../types/Commons/anchor.type'

/*********************************************************
 * BORDER_REGEX
 *
 * @description
 * Decoupe une valeur `border` libre en trois groupes — `width`, `style`,
 * `color`. Sert la prop globale `border` (`useBorder`) ET les six props
 * directionnelles, via `parseBorderPositionValue`.
 *
 * @description
 * Formes acceptees en COULEUR, dans cet ordre d'alternance : `var()` DOIT
 * preceder la branche `[A-Za-z]+`, sinon `var` serait mange comme un mot
 * avant que le groupe parenthese ait sa chance.
 * @description
 * • litteral hex — `#abc` / `#aabbcc`
 * @description
 * • fonction CSS — `rgb(…)` / `rgba(…)` / `hsl(…)` / `hsla(…)`
 * @description
 * • custom property — `var(--origam-color__action--primary---bg)`, repli inclus
 * @description
 * • mot-cle nomme — `red`, `currentColor`, `transparent`, …
 *
 * @description
 * ⛔ UN `var()` EN LARGEUR N'EST ACCEPTE QUE S'IL EST SUIVI D'UN MOT-CLE DE
 * STYLE, et le lookahead qui l'impose est la partie a ne pas simplifier.
 * Les trois groupes sont quantifies `{0,4}` et peuvent TOUS matcher vide :
 * une alternative `var()` NUE dans `width` happerait donc `var(--ma-couleur)`
 * — une couleur SEULE, cas courant — avant que `color` ait sa chance. On
 * reparerait la chaine a trois jetons en cassant celle a un jeton.
 * @description
 * `(?= +(?:<styles>))` leve l'ambiguite : `var(--w) solid var(--c)` donne
 * `width=var(--w)`, tandis que `var(--c)` seul reste une couleur. Mesure —
 * table de verite et CONTROLES NEGATIFS dans
 * `packages/tests/TU/utils/Commons/border.util.spec.ts`.
 * @description
 * Ce que le `var()` en largeur debloque, et pourquoi c'est un defaut de
 * production et pas un confort : avant ce lot, `borderLeft="var(--w) solid
 * var(--c)"` faisait tomber la valeur ENTIERE dans le groupe `color`, donc
 * `useBorder` emettait un `border-left-color` invalide que le navigateur
 * jetait — bord absent, aucun diagnostic. Les deux chaines que la SCSS de
 * Blockquote porte aujourd'hui sont exactement de cette forme.
 * @description
 * Le cas `var(--w) var(--c)` (largeur + couleur, sans style) reste NON
 * resolu, a dessein : il est ambigu par nature et aucune valeur du depot ne
 * l'utilise. Tordre la regex pour lui couterait la garantie ci-dessus.
 *
 * @description
 * ⚠️ LIMITE CONNUE, NON CORRIGEE ICI : `[^)]+` s'arrete a la premiere
 * parenthese fermante, donc un repli imbrique ne matche pas DU TOUT et la
 * valeur entiere est rejetee. Deja vrai avant ce lot, et le depot en porte
 * une occurrence — `1px solid var(--origam-color__border---subtle, rgba(0,
 * 0, 0, 0.12))`.
 *
 * @description
 * ⚠️ UNE LARGEUR `var()` QUI CONTIENT UNE ESPACE NE PASSE QUE PAR LE CHEMIN
 * PAR COTE. Les deux consommateurs ne traitent pas les groupes pareil :
 * `parseBorderPositionValue` (props `borderLeft` / `borderBlock` / …) prend
 * `match.width` EN ENTIER, alors que `useBorder` sur la prop GLOBALE `border`
 * fait `String(match[key]).split(' ')` pour distribuer 1/2/4 valeurs sur les
 * axes — et y coupe donc `var(--x, 4px)` en deux fragments invalides. Mesure
 * et non-regression : voir les trois tests « path » dans
 * `packages/tests/TU/utils/Commons/border.util.spec.ts`.
 * @description
 * Avant ce lot la meme valeur tombait entiere dans `color` et y etait scindee
 * en QUATRE : aucun bord dans les deux cas, donc pas de regression visible —
 * mais ce n'est pas repare pour autant. Un preset de variant portant une
 * largeur tokenisee doit viser une prop PAR COTE ou D'AXE, jamais `border`.
 *
 * @description
 * La liste des mots-cles de style vient de `BORDER_STYLE` plutot que d'etre
 * recopiee : le lookahead et le groupe `style` doivent nommer le MEME
 * ensemble, et deux copies litterales finiraient par deriver.
 ********************************************************/
const BORDER_STYLE_ALTERNATION = Object.values(BORDER_STYLE).join('|')

const BORDER_LENGTH_UNITS = '(?:px|pt|PC|in|cm|mm|em|rem|%|ex|ch|fr)?'

const BORDER_COLOR_HEX = '(?:(?:#)(?:[a-f0-9]{3}|[a-f0-9]{6}))'
const BORDER_COLOR_VAR = '(?:var\\(--[^)]+\\))'
const BORDER_COLOR_FUNCTION = '(?:(?:rgb|hsl|rgba)a?\\(.*\\))'
const BORDER_COLOR_NAMED = '(?:[A-Za-z]+)'

const BORDER_COLOR_GROUP = `(?<color>(?: ?(?:${BORDER_COLOR_HEX}|${BORDER_COLOR_VAR}|${BORDER_COLOR_FUNCTION}|${BORDER_COLOR_NAMED})){0,4})`

export const BORDER_REGEX = new RegExp(
    '^'
    + `(?<width>(?: ?var\\(--[^)]+\\)(?= +(?:${BORDER_STYLE_ALTERNATION}))| ?(?:[0-9]+)${BORDER_LENGTH_UNITS}){0,4})`
    + ' {0,1}'
    + `(?<style>(?:(?: ?(?:${BORDER_STYLE_ALTERNATION}))+){0,4})`
    + ' ?'
    + BORDER_COLOR_GROUP
    + '$'
)

/*********************************************************
 * BORDER_POSITION_MAP
 *
 * @description
 * Maps each physical side to its width and color border props, such
 * as `borderTop` and `borderTopColor`.
 *
 * @remarks
 * `IBorderProps` names these side props physically, unlike the
 * 4-value form of the `border` shorthand, which spreads over logical
 * axes (see `formatBorderStylesVar`). `useBorder` reads this map to
 * emit physical declarations (`border-top-width`, …), so there is
 * nothing to translate.
 ********************************************************/
export const BORDER_POSITION_MAP = [
    /*********************************************************
     * {side: BLOCK.TOP, widthProp: 'borderTop', colorProp: 'borderTopColor'}
     *
     * @description
     * Top side and its border width and color props.
     ********************************************************/
    {side: BLOCK.TOP, widthProp: 'borderTop', colorProp: 'borderTopColor'},
    /*********************************************************
     * {side: INLINE.RIGHT, widthProp: 'borderRight', colorProp: 'borderRightColor'}
     *
     * @description
     * Right side and its border width and color props.
     ********************************************************/
    {side: INLINE.RIGHT, widthProp: 'borderRight', colorProp: 'borderRightColor'},
    /*********************************************************
     * {side: BLOCK.BOTTOM, widthProp: 'borderBottom', colorProp: 'borderBottomColor'}
     *
     * @description
     * Bottom side and its border width and color props.
     ********************************************************/
    {side: BLOCK.BOTTOM, widthProp: 'borderBottom', colorProp: 'borderBottomColor'},
    /*********************************************************
     * {side: INLINE.LEFT, widthProp: 'borderLeft', colorProp: 'borderLeftColor'}
     *
     * @description
     * Left side and its border width and color props.
     ********************************************************/
    {side: INLINE.LEFT, widthProp: 'borderLeft', colorProp: 'borderLeftColor'},
] as const

/*********************************************************
 * BORDER_LOGICAL_AXIS_MAP
 *
 * @description
 * Maps the logical axes to the `borderBlock` and `borderInline`
 * props.
 *
 * @remarks
 * These two props are already logical and map straight onto
 * `border-block-*` / `border-inline-*`: the browser resolves
 * start/end from the writing mode.
 *
 * There is no `colorProp`: color overrides are defined per edge, not
 * per axis, and an axis color would be ambiguous about which of its
 * two edges it paints. This is the axis/edge distinction, not
 * physical versus logical.
 ********************************************************/
export const BORDER_LOGICAL_AXIS_MAP: ReadonlyArray<{ axis: TBorderLogicalAxis, widthProp: 'borderBlock' | 'borderInline' }> = [
    /*********************************************************
     * {axis: BORDER_LOGICAL_AXIS.BLOCK, widthProp: 'borderBlock'}
     *
     * @description
     * Block axis and its border prop.
     ********************************************************/
    {axis: BORDER_LOGICAL_AXIS.BLOCK, widthProp: 'borderBlock'},
    /*********************************************************
     * {axis: BORDER_LOGICAL_AXIS.INLINE, widthProp: 'borderInline'}
     *
     * @description
     * Inline axis and its border prop.
     ********************************************************/
    {axis: BORDER_LOGICAL_AXIS.INLINE, widthProp: 'borderInline'},
] as const

/*********************************************************
 * BORDER_LOGICAL_SIDE_MAP
 *
 * @description
 * Maps each logical edge to its width and color border props, such
 * as `borderInlineStart` and `borderInlineStartColor`.
 *
 * @remarks
 * Same shape as `BORDER_POSITION_MAP` on purpose: `useBorder` runs
 * the same loop body over both, so a `side` of `inline-start` yields
 * the native `border-inline-start-*` longhands. A physical prop such
 * as `borderLeft` would break RTL.
 *
 * Value grammar and its limits are shared with the other two grids
 * (`parseBorderPositionValue` and `BORDER_REGEX`): `calc()` and
 * fractional widths such as `0.5rem solid red` fail the regex, so
 * nothing is emitted. A tokenised width works only as `var(--x)
 * <style>`, and a bare number bypasses the regex through
 * `convertToUnit`. The limits are pinned in
 * `border-logical-side.spec.ts`.
 ********************************************************/
export const BORDER_LOGICAL_SIDE_MAP: ReadonlyArray<{
    side: TLogicalSide,
    widthProp: 'borderBlockStart' | 'borderBlockEnd' | 'borderInlineStart' | 'borderInlineEnd',
    colorProp: 'borderBlockStartColor' | 'borderBlockEndColor' | 'borderInlineStartColor' | 'borderInlineEndColor'
}> = [
    /*********************************************************
     * {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.START}`, widthProp: 'borderBlockStart', colorProp: 'borderBlockStartColor'}
     *
     * @description
     * Block start edge and its border width and color props.
     ********************************************************/
    {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.START}`, widthProp: 'borderBlockStart', colorProp: 'borderBlockStartColor'},
    /*********************************************************
     * {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.END}`, widthProp: 'borderBlockEnd', colorProp: 'borderBlockEndColor'}
     *
     * @description
     * Block end edge and its border width and color props.
     ********************************************************/
    {side: `${BORDER_LOGICAL_AXIS.BLOCK}-${START_END.END}`, widthProp: 'borderBlockEnd', colorProp: 'borderBlockEndColor'},
    /*********************************************************
     * {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.START}`, widthProp: 'borderInlineStart', colorProp: 'borderInlineStartColor'}
     *
     * @description
     * Inline start edge and its border width and color props.
     ********************************************************/
    {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.START}`, widthProp: 'borderInlineStart', colorProp: 'borderInlineStartColor'},
    /*********************************************************
     * {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.END}`, widthProp: 'borderInlineEnd', colorProp: 'borderInlineEndColor'}
     *
     * @description
     * Inline end edge and its border width and color props.
     ********************************************************/
    {side: `${BORDER_LOGICAL_AXIS.INLINE}-${START_END.END}`, widthProp: 'borderInlineEnd', colorProp: 'borderInlineEndColor'},
] as const

/*********************************************************
 * BORDER_PROP_KEYS
 *
 * @description
 * Every border prop name, used by fields to pass borders to the
 * inner field rather than to the outer input.
 *
 * @remarks
 * TextField, TextareaField, PasswordField and FileField hand this
 * surface to `<origam-field>` and withhold it from `<origam-input>`:
 * the input is the outer box with no notch, so a border painted
 * there crosses the floating label. The split is an exclude list for
 * `filterProps`, named once here because one forgotten key would
 * silently bring the defect back for that value.
 ********************************************************/
export const BORDER_PROP_KEYS = [
    /*********************************************************
     * 'border'
     *
     * @description
     * The border prop, part of the border prop set.
     ********************************************************/
    'border',
    /*********************************************************
     * 'borderTop'
     *
     * @description
     * The borderTop prop, part of the border prop set.
     ********************************************************/
    'borderTop',
    /*********************************************************
     * 'borderRight'
     *
     * @description
     * The borderRight prop, part of the border prop set.
     ********************************************************/
    'borderRight',
    /*********************************************************
     * 'borderBottom'
     *
     * @description
     * The borderBottom prop, part of the border prop set.
     ********************************************************/
    'borderBottom',
    /*********************************************************
     * 'borderLeft'
     *
     * @description
     * The borderLeft prop, part of the border prop set.
     ********************************************************/
    'borderLeft',
    /*********************************************************
     * 'borderBlock'
     *
     * @description
     * The borderBlock prop, part of the border prop set.
     ********************************************************/
    'borderBlock',
    /*********************************************************
     * 'borderInline'
     *
     * @description
     * The borderInline prop, part of the border prop set.
     ********************************************************/
    'borderInline',
    /*********************************************************
     * 'borderBlockStart'
     *
     * @description
     * The borderBlockStart prop, part of the border prop set.
     ********************************************************/
    'borderBlockStart',
    /*********************************************************
     * 'borderBlockEnd'
     *
     * @description
     * The borderBlockEnd prop, part of the border prop set.
     ********************************************************/
    'borderBlockEnd',
    /*********************************************************
     * 'borderInlineStart'
     *
     * @description
     * The borderInlineStart prop, part of the border prop set.
     ********************************************************/
    'borderInlineStart',
    /*********************************************************
     * 'borderInlineEnd'
     *
     * @description
     * The borderInlineEnd prop, part of the border prop set.
     ********************************************************/
    'borderInlineEnd',
    /*********************************************************
     * 'borderColor'
     *
     * @description
     * The borderColor prop, part of the border prop set.
     ********************************************************/
    'borderColor',
    /*********************************************************
     * 'borderStyle'
     *
     * @description
     * The borderStyle prop, part of the border prop set.
     ********************************************************/
    'borderStyle',
    /*********************************************************
     * 'borderTopColor'
     *
     * @description
     * The borderTopColor prop, part of the border prop set.
     ********************************************************/
    'borderTopColor',
    /*********************************************************
     * 'borderRightColor'
     *
     * @description
     * The borderRightColor prop, part of the border prop set.
     ********************************************************/
    'borderRightColor',
    /*********************************************************
     * 'borderBottomColor'
     *
     * @description
     * The borderBottomColor prop, part of the border prop set.
     ********************************************************/
    'borderBottomColor',
    /*********************************************************
     * 'borderLeftColor'
     *
     * @description
     * The borderLeftColor prop, part of the border prop set.
     ********************************************************/
    'borderLeftColor',
    /*********************************************************
     * 'borderBlockStartColor'
     *
     * @description
     * The borderBlockStartColor prop, part of the border prop set.
     ********************************************************/
    'borderBlockStartColor',
    /*********************************************************
     * 'borderBlockEndColor'
     *
     * @description
     * The borderBlockEndColor prop, part of the border prop set.
     ********************************************************/
    'borderBlockEndColor',
    /*********************************************************
     * 'borderInlineStartColor'
     *
     * @description
     * The borderInlineStartColor prop, part of the border prop set.
     ********************************************************/
    'borderInlineStartColor',
    /*********************************************************
     * 'borderInlineEndColor'
     *
     * @description
     * The borderInlineEndColor prop, part of the border prop set.
     ********************************************************/
    'borderInlineEndColor',
] as const

/*********************************************************
 * BORDER_KEYWORD_WIDTH
 *
 * @description
 * CSS width of each `border` keyword: `none`, `thin` and `thick`.
 *
 * @remarks
 * Each width is the same token as the matching
 * `.origam--border-{kw}` utility in `origam-utilities.css`.
 * `useBorder` also emits it inline because a component's scoped
 * rule, `.class[data-v-hash]` (0,2,0), outranks the utility (0,1,0)
 * whatever the sheet order.
 ********************************************************/
export const BORDER_KEYWORD_WIDTH: Readonly<Record<TBorderWidthKeyword, string>> = {
    /*********************************************************
     * none
     *
     * @description
     * Zero border width.
     ********************************************************/
    none: 'var(--origam-border__width---0)',
    /*********************************************************
     * thin
     *
     * @description
     * Thin border width.
     ********************************************************/
    thin: 'var(--origam-border__width---thin)',
    /*********************************************************
     * thick
     *
     * @description
     * Thick border width.
     ********************************************************/
    thick: 'var(--origam-border__width---2)'
} as const

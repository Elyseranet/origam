import { computed } from 'vue'

import { FONT_FAMILY } from '../../enums/Commons/font-family.enum'
import { FONT_SIZE } from '../../enums/Commons/font-size.enum'
import { FONT_WEIGHT } from '../../enums/Commons/font-weight.enum'
import { LETTER_SPACING } from '../../enums/Commons/letter-spacing.enum'
import { LINE_HEIGHT } from '../../enums/Commons/line-height.enum'
import type { ITypographyProps } from '../../interfaces/Commons/typography.interface'

/**
 * useTypography — cross-cutting typography surface, the font counterpart of
 * `useMargin` / `useBorder` / `useColor`. Reads the six `ITypographyProps`
 * and, for every prop the consumer set, emits an inline custom property that
 * re-points the component's own font variable at the matching primitive
 * token. Unset props emit nothing, so the theme value stays in control.
 *
 * TWO CHANNELS, and the difference is load-bearing. The five TOKEN props
 * (`fontFamily` / `fontSize` / `fontWeight` / `lineHeight` /
 * `letterSpacing`) are token KEYS, wrapped into
 * `var(--origam-font__{group}---{value})`. `fontStyle` is a PASSTHROUGH: its
 * value is a CSS keyword emitted verbatim, because `font-style` has no
 * design scale and no `--origam-font__style---*` group exists (nor should).
 * See `TYPOGRAPHY_PASSTHROUGH_MAP` below.
 *
 * Inline-styles ONLY (no utility classes). There is no `.origam--font-*`
 * family in `assets/css/tokens/origam-utilities.css`, so — per the
 * classes-first contract — we do not invent classes here. When/if Style
 * Dictionary starts emitting font utilities, add a `typographyClasses`
 * computed mirroring `useBorder`; until then a single `typographyStyles`
 * return is the honest shape.
 *
 * `typographyStyles` is a single flat `{ '--var': 'value' }` object (or `null`
 * when nothing is set), NOT an array of objects. Both consumption paths need
 * this: Vue's inline `:style` deep-flattens either form, but components that
 * route their styles through `useStyle()` (Btn) feed the value into a string
 * serialiser that only stringifies objects at the top level of the styles
 * array — a nested array would leak as `[object Object]`. A flat object drops
 * straight into both.
 *
 * @param props      the component props (must satisfy `ITypographyProps`).
 * @param varPrefix  the var namespace owned by the component, passed AS-IS.
 *                   For a block root that is the block name (`'btn'`,
 *                   `'title'`); for a BEM child surface it is the full child
 *                   namespace (`'card__text'`, `'picker__title'`) so the
 *                   emitted var matches the SCSS the component already reads.
 *
 * @example
 * const { typographyStyles } = useTypography(props, 'btn')
 * // fontSize="xl" → { '--origam-btn---font-size': 'var(--origam-font__size---xl)' }
 *
 * ------------------------------------------------------------------------
 * ROLLOUT RECIPE (batch-1) — `component → varPrefix → props with real effect`
 * ------------------------------------------------------------------------
 * A prop only has a VISIBLE effect when the component's SCSS already reads
 * the matching `--origam-{prefix}---{property}` var. Props outside that set
 * still type-check and emit their var, but paint nothing until the SCSS
 * consumes it — do NOT add SCSS rules to force an effect without flagging it.
 *
 *   Component   | varPrefix    | props with a real visual effect
 *   ------------|--------------|-----------------------------------------------
 *   Title (ref) | title        | fontFamily fontSize fontWeight lineHeight letterSpacing
 *   Btn   (ref) | btn          | fontSize fontWeight letterSpacing lineHeight
 *                              |   (fontFamily emits but Btn SCSS has no
 *                              |    font-family rule → no effect; document it)
 *   Label       | label        | fontSize fontWeight letterSpacing lineHeight
 *   Chip        | chip         | fontFamily fontSize fontWeight letterSpacing textTransform
 *   Blockquote  | blockquote   | fontFamily fontSize fontWeight lineHeight fontStyle
 *   Code        | code         | fontFamily fontSize lineHeight
 *   Kbd         | kbd          | fontFamily fontSize fontWeight
 *   Tooltip     | tooltip      | fontSize fontWeight lineHeight
 *                              |   (BEM child — bind on the `__content`
 *                              |    surface, NOT the teleport root)
 *   Avatar      | avatar       | fontSize fontWeight letterSpacing lineHeight
 *
 * Rollout steps per component (mirror the Title / Btn retrofit):
 *   1. `extends ITypographyProps` on the component interface.
 *   2. `const { typographyStyles } = useTypography(props, '<prefix>')`.
 *   3. Spread `typographyStyles.value` into the root (or BEM-surface)
 *      `:style` array — for floating/teleport components put it on the
 *      element that owns the visible surface, never the overlay root.
 *   4. Story: add a `<StoryGroup title="Typography">` with the shared
 *      `FONT_*_OPTIONS` selects (only the props that have a real effect).
 *   5. Doc: add the Props rows. Spec: ≥1 unit test per effective prop
 *      asserting the inline var, façon `OrigamTitle.spec.ts`.
 *
 * ------------------------------------------------------------------------
 * CONVENTION — generic var is the override channel (fontSize vs size/density)
 * ------------------------------------------------------------------------
 * `--origam-{prefix}---font-size` (no suffix) IS the channel through which the
 * `fontSize` prop overrides a component's own size/density variant. Therefore:
 *
 *   • NEVER pre-define the generic `--origam-{prefix}---font-size` as a token
 *     when per-size tokens (`--origam-{prefix}---font-size-{xs|sm|…}`) exist.
 *     If it is emitted, it always resolves and collapses every size variant to
 *     that one value (the Chip/Kbd bug). Keep per-size tokens; drop the generic.
 *   • Each `&--size-*` / `&--density-*` rule must read GENERIC-FIRST:
 *       font-size: var(--origam-{prefix}---font-size,
 *                      var(--origam-{prefix}---font-size-{size}, <literal default>));
 *     so `useTypography` (which sets the generic inline only when `fontSize` is
 *     passed) wins, and the per-size token drives when `fontSize` is unset.
 *   • If a component has per-size tokens but NO generic token (suffixed-only,
 *     e.g. Icon), there is nothing to delete — just add the generic-first read.
 *
 * Components touched by this convention so far: Chip, Kbd (fixed), Title (via
 * its density rules). EmptyState is the remaining suffixed-size case (BEM-child
 * prefixes). Icon is excluded from the typography surface (its `size` IS its
 * font-size).
 *
 * ------------------------------------------------------------------------
 * VAGUE-2 ROLLOUT TARGETS — `component → varPrefix → carrier surface`
 * ------------------------------------------------------------------------
 * Bind `typographyStyles` on the carrier surface; props with real effect are
 * those whose var the SCSS actually reads. (✓ = done.)
 *
 *   ROOT prefix (style on the component root):
 *     CardText           card-text          | Input        input
 *     ListSubheader ✓    list-subheader     | SystemBar    system-bar
 *     PickerTitle ✓      picker-title       | TextMask     text-mask (full surface)
 *     Messages ✓         messages
 *
 *   BEM-CHILD prefix (style on the named child element, NOT the root):
 *     Field        field__label            | Toolbar  toolbar__title
 *     ExpansionPanelHeader expansion-panel__header | Alert  alert__title
 *     Clipboard    clipboard__feedback     | Form     form__details
 *     Tab          tabs__item              | Bracket  bracket-double-label
 *     BracketRound bracket-round-title
 *     Pagination ✓ pagination--info  (carrier = .origam-pagination__info)
 *     Badge        badge__badge      (⚠ floating: the pill, not the overlay)
 *
 *   TELEPORT (style on the visible item, never the teleport root):
 *     SnackbarItem snackbar-item (+ __title/__message for fontWeight)
 *
 *   MULTI-SURFACE — pending a design decision (one prop → which surface?):
 *     CardHeader (__title/__subtitle), ListItem (__title/__subtitle),
 *     DataList (__title/__text), Table (root/__caption/__header-cell).
 *
 *   SUFFIXED-SIZE — needs the generic-first fix above, on its child prefixes:
 *     EmptyState (empty-state__title / empty-state__description).
 *
 *   OUT OF SCOPE: Icon (size IS font-size); BottomNav (inherits btn vars);
 *     Breadcrumb / Counter / Stepper / Timeline and pure containers (no own
 *     font var); Charts (SVG <text>, separate track).
 */
const TYPOGRAPHY_TOKEN_MAP = [
    ['fontFamily', 'font-family', 'font__family', FONT_FAMILY],
    ['fontSize', 'font-size', 'font__size', FONT_SIZE],
    ['fontWeight', 'font-weight', 'font__weight', FONT_WEIGHT],
    ['lineHeight', 'line-height', 'font__lineHeight', LINE_HEIGHT],
    ['letterSpacing', 'letter-spacing', 'font__letterSpacing', LETTER_SPACING]
] as const satisfies ReadonlyArray<readonly [keyof ITypographyProps, string, string, Record<string, string>]>

/*********************************************************
 * TYPOGRAPHY_PASSTHROUGH_MAP
 *
 * @description
 * Les props dont la valeur sort TELLE QUELLE dans
 * `--origam-{prefix}---{propriete}`, sans enveloppe `var()`. Table separee
 * de `TYPOGRAPHY_TOKEN_MAP` parce que les deux canaux ne font pas la meme
 * chose, et melanger les deux dans une seule table a trois colonnes
 * demanderait une colonne sentinelle que chaque lecteur devrait decoder.
 *
 * @description
 * ⛔ `font-style` n'est PAS une echelle de design. `italic` / `normal` /
 * `oblique` sont des mots-cles CSS ; aucun groupe `--origam-font__style---*`
 * n'existe dans `primitive.css` et il n'en faut pas. Passee par
 * `TYPOGRAPHY_TOKEN_MAP`, la valeur sortirait en
 * `var(--origam-font__style---italic)` — un nom que nulle feuille ne
 * declare, donc une declaration invalide qui ne peint rien.
 *
 * @description
 * Emis APRES le canal token dans `typographyStyles`, mais l'ordre est sans
 * effet ici : les deux canaux ecrivent des cles disjointes dans le meme
 * objet plat. L'ordre compterait si une prop appartenait aux deux tables —
 * ce que le type `keyof ITypographyProps` n'interdit pas, et qu'il ne faut
 * donc pas introduire.
 ********************************************************/
const TYPOGRAPHY_PASSTHROUGH_MAP = [
    ['fontStyle', 'font-style'],
    ['textTransform', 'text-transform']
] as const satisfies ReadonlyArray<readonly [keyof ITypographyProps, string]>

/*********************************************************
 * useTypography
 *
 * @description
 * For each of the five token typography props the consumer sets (`fontFamily`, `fontSize`,
 * `fontWeight`, `lineHeight`, `letterSpacing`), emits an inline custom property that repoints
 * to the matching primitive token. A prop left unset emits nothing, so the theme and the
 * variant stay in charge.
 *
 * Volet typographique de `useMargin`/`useBorder`/`useColor` : pour
 * chacune des cinq `ITypographyProps` de TOKEN (`fontFamily`, `fontSize`,
 * `fontWeight`, `lineHeight`, `letterSpacing`) que le consommateur a
 * fixee, emet une custom property inline `--origam-{varPrefix}---{prop}`
 * qui repointe vers le token primitif correspondant. Une prop non fixee
 * n'emet rien — le theme/la variante du composant garde la main.
 *
 * @description
 * La sixieme, `fontStyle`, passe par un canal PASSTHROUGH : sa valeur est
 * un mot-cle CSS rendu verbatim, sans enveloppe `var()`. Voir
 * `TYPOGRAPHY_PASSTHROUGH_MAP` pour le pourquoi.
 *
 * @description
 * INLINE UNIQUEMENT (pas de classe utilitaire — `origam-utilities.css`
 * n'a pas de famille `.origam--font-*`), et `typographyStyles` est un
 * objet PLAT `{ '--var': valeur }` (jamais un tableau) : `useStyle()`
 * (consomme par Btn) serialise le tableau de styles au premier niveau
 * seulement, un objet imbrique y fuirait en `[object Object]`. ⛔ Le
 * var GENERIQUE emis ici (`--origam-{prefix}---font-size`, sans suffixe)
 * est le canal via lequel `fontSize` ecrase une variante `size`/`density`
 * du composant — un token statique portant ce meme nom generique
 * ecraserait TOUJOURS la variante (bug historique Chip/Kbd) ; la SCSS du
 * composant doit lire ce generique EN PREMIER, avec le token par taille
 * en repli.
 *
 * @description
 * #1104 / #1018 : les cinq props de token acceptent aussi une valeur CSS
 * libre (`0.9375rem`, `var(--x)`) — seule une marche de leur enum est une cle
 * de token ; toute autre valeur sort verbatim.
 *
 * @param props Typography props to translate.
 * @param varPrefix Component prefix of the emitted CSS variables.
 ********************************************************/
export function useTypography (props: ITypographyProps, varPrefix: string) {

    const typographyStyles = computed(() => {
        const styles: Record<string, string> = {}

        for (const [propKey, cssProp, tokenGroup, rungs] of TYPOGRAPHY_TOKEN_MAP) {
            const value = props[propKey]

            if (value) {
                const isFree = !(Object.values(rungs) as string[]).includes(String(value))
                styles[`--origam-${varPrefix}---${cssProp}`] = isFree ? String(value) : `var(--origam-${tokenGroup}---${value})`
            }
        }

        for (const [propKey, cssProp] of TYPOGRAPHY_PASSTHROUGH_MAP) {
            const value = props[propKey]

            if (value) {
                styles[`--origam-${varPrefix}---${cssProp}`] = String(value)
            }
        }

        return Object.keys(styles).length ? styles : null
    })

    return { typographyStyles }
}

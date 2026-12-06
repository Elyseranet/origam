import { computed, reactive } from 'vue'
import type { ComputedRef, Ref } from 'vue'

import { useBorder } from './border.composable'
import { useElevation } from './elevation.composable'
import { useMargin } from './margin.composable'
import { useOpacity } from './opacity.composable'
import { usePadding } from './padding.composable'
import { useRounded } from './rounded.composable'

import { getForeground, isCssColor, isIntent, isParsableColor, isUtilityIntent, parseColor, rawBgExprWithState, tokenForegroundForIntent, tokenStylesForIntent, tonalTokensForIntent, warnLegacyColor } from '../../utils/Commons/color.util'

import type { IBorderProps } from '../../interfaces/Commons/border.interface'
import type { IMarginProps } from '../../interfaces/Commons/margin.interface'
import type { IOpacityProps } from '../../interfaces/Commons/opacity.interface'
import type { IPaddingProps } from '../../interfaces/Commons/padding.interface'
import type { IRoundedProps } from '../../interfaces/Commons/rounded.interface'
import type { IActiveState, IHoverState } from '../../interfaces/Commons/state-effect.interface'

import type { TBgFgRole, TColor } from '../../types/Commons/color.type'
import type { TIntent } from '../../types/Commons/intent.type'
import type { TStateEffectProps } from '../../types/Commons/state-effect.type'

// ────────────────────────────────────────────────────────────────────────────
// `useStateEffect` — single composable for state-aware visual styles.
//
// Replaces the chain `useColorEffect` + `useBorder` + `useRounded` +
// `useElevation` + `usePadding` + `useMargin` that every visual component
// had to repeat. Reads the consumer's `hover` / `active` props (which are
// now `boolean | IHoverState | IActiveState`) and emits 8 axes of state-
// aware classes + styles.
//
// Axes covered (10 — matches the surface of IStateEffectConfig; 9 opacity
// and 10 borderColor are documented at their pickEffective call below):
//   1. color          — foreground / text
//   2. bgColor        — surface background
//   3. border         — width / style / direction / color
//   4. rounded        — corner radius
//   5. elevation      — box-shadow
//   6. padding        — inner spacing (single scalar)
//   7. margin         — outer spacing (single scalar)
//   8. gap            — flex / grid gap (single scalar)
// Color resolution keeps the existing `useColorEffect` semantics
// verbatim (intent darkening at -20 % hover / -30 % active, same-intent
// rule, color-clash auto-contrast). Only the WIRING changes: instead
// of reading `props.hoverColor` / `props.hoverBgColor` / etc., we read
// `hoverState.value?.color` / `hoverState.value?.bgColor` and the
// active-state mirror.
//
// Other axes simply delegate to the existing per-axis composables —
// `useBorder`, `useRounded`, `useElevation`, `usePadding`, `useMargin`
// — but with a `computed` Ref that swaps to the override value when
// the state is engaged. The downstream composables already accept a
// `Ref` argument (single value overload), so no signature changes on
// their side.
// ────────────────────────────────────────────────────────────────────────────

/**
 * Pick the effective value for a given axis based on the active state.
 *
 * Resolution order (per axis), matching the body below line for line:
 *   1. isHover=true  AND hoverState?.{axis}  != null  → hoverState.{axis}
 *   2. isActive=true AND activeState?.{axis} != null  → activeState.{axis}
 *   3. default                                        → rest()
 *
 * ⛔ `hover` outranks `active`, not the reverse: hovering an element that is
 * already pressed or selected shows the HOVER surface. This block previously
 * claimed the opposite while the body did what it does now — measured with
 * hoverState.bgColor='success' / activeState.bgColor='danger' over a resting
 * 'primary', both engaged resolves to 'success'. Same precedence as the
 * `bgRole` ternary in `colorStyles` below, and as `useColorEffect`.
 */
function pickEffective<T> (
    // The RESTING value is passed as a GETTER, not an eager value: reading
    // `props.color` at the call site would capture the value at setup time and
    // the `return rest` default branch would never see later prop changes — so
    // changing `color` / `bgColor` / … at runtime (controls, v-model, parent
    // re-render) silently did nothing. A getter keeps the default branch
    // reactive on the underlying prop.
    rest: () => T | undefined,
    isHover: Ref<boolean> | ComputedRef<boolean>,
    isActive: Ref<boolean> | ComputedRef<boolean>,
    hoverState: ComputedRef<IHoverState | undefined>,
    activeState: ComputedRef<IActiveState | undefined>,
    key: keyof IHoverState,
): ComputedRef<T | undefined> {
    return computed(() => {
        // Display priority: normal → active → HOVER. Hover wins over active,
        // so hovering a pressed / selected element shows the hover surface.
        if (isHover.value && hoverState.value?.[key] != null) {
            return hoverState.value[key] as unknown as T
        }
        if (isActive.value && activeState.value?.[key] != null) {
            return activeState.value[key] as unknown as T
        }
        return rest()
    })
}

const noopRef = computed(() => false)

/**
 * Display priority: normal → active → HOVER. Hover takes precedence over
 * active, so a simultaneous press+hover lands on the hover surface.
 */
function resolveBgRole (isHover: boolean, isActive: boolean, hoverHasOwnBg: boolean, activeHasOwnBg: boolean): TBgFgRole {
    if (isHover && !hoverHasOwnBg) return 'hover'
    if (isActive && !activeHasOwnBg) return 'active'
    return 'default'
}

/** Background declaration + the intent's fixed contrast fg (text never darkens with bg). */
function resolveBackground (bgColor: TColor | undefined, bgRole: TBgFgRole): { bgDecl: string | null, bgIntentFg: string | null } {
    if (bgColor && isIntent(bgColor)) {
        const m = tokenStylesForIntent(bgColor, bgRole)
        return {
            bgDecl: `background-color: ${m['background-color']}`,
            bgIntentFg: tokenStylesForIntent(bgColor, 'default').color
        }
    }
    if (bgColor === 'transparent') {
        return { bgDecl: `background-color: ${rawBgExprWithState('transparent', bgRole)}`, bgIntentFg: null }
    }
    if (bgColor && typeof bgColor === 'string' && isCssColor(bgColor)) {
        warnLegacyColor('bgColor', bgColor)
        return { bgDecl: `background-color: ${rawBgExprWithState(bgColor, bgRole)}`, bgIntentFg: null }
    }
    return { bgDecl: null, bgIntentFg: null }
}

function resolveForeground (color: TColor | undefined, bgColor: TColor | undefined, bgIntentFg: string | null): string | null {
    if (color && isIntent(color)) {
        // Color-clash auto-contrast: same intent on both axes →
        // swap to bg's paired contrast token instead of intent's
        // own hue (unreadable hue-on-hue otherwise).
        const clash = bgIntentFg && bgColor && isIntent(bgColor) && color === bgColor
        return `color: ${clash ? bgIntentFg : tokenForegroundForIntent(color)}`
    }
    if (color && typeof color === 'string' && isCssColor(color)) {
        if (color !== 'transparent') warnLegacyColor('color', color)
        return `color: ${color}`
    }
    if (color) return null
    if (bgIntentFg) return `color: ${bgIntentFg}`
    if (bgColor && typeof bgColor === 'string' && bgColor !== 'transparent' && isParsableColor(bgColor)) {
        const parsed = parseColor(bgColor)
        if (parsed.a == null || parsed.a === 1) return `color: ${getForeground(parsed)}`
    }
    return null
}

/*********************************************************
 * useStateEffect
 *
 * @description
 * Composable unique remplacant la chaine `useColorEffect` +
 * `useBorder` + `useRounded` + `useElevation` + `usePadding` + `useMargin`
 * que chaque composant visuel devait repeter. Lit les etats `isHover`/
 * `isActive`/`isDisabled` (et leurs overrides `hoverState`/`activeState`)
 * et resout 10 axes state-aware : color, bgColor, border, borderColor,
 * rounded, elevation, padding, margin, gap, opacity — chacun avec
 * classes ET styles.
 * Priorite de resolution par axe : HOVER gagne sur ACTIVE (survoler un
 * element presse/selectionne montre la surface hover), qui gagne sur la
 * valeur de repos (`props.xxx`).
 *
 * @description
 * #1744 — `tonal` remplace le fond par `bgSubtle`, le texte par `fgSubtle` et,
 * sans `borderColor` explicite, la couleur de bordure par celle de l'intention
 * (`tonalTokensForIntent`). Les classes utilitaires de couleur sont alors vides.
 *
 * @description
 * ⛔ `status` (`success|info|warning|error`) ECRASE `color`/`bgColor` —
 * il n'est PAS surchargeable par les props de couleur du consommateur,
 * sinon le statut serait cosmetiquement sans effet. Les props directionnelles
 * (`borderTop`, `paddingBlock`, `marginInline`, les coins `roundedTopLeft`…)
 * ne sont PAS state-swappables : elles sont lues directement depuis
 * `props` via un objet `reactive` a accesseurs `get` — jamais un litteral
 * plat, qui figerait la valeur au moment de l'appel et casserait la
 * reactivite sur un changement de prop ulterieur (meme piege que
 * `pickEffective` documente plus haut pour la valeur de repos).
 ********************************************************/
export function useStateEffect (
    props: TStateEffectProps,
    isHover: Ref<boolean> | ComputedRef<boolean> = noopRef,
    isActive: Ref<boolean> | ComputedRef<boolean> = noopRef,
    hoverState: ComputedRef<IHoverState | undefined> = computed(() => undefined),
    activeState: ComputedRef<IActiveState | undefined> = computed(() => undefined),
    isDisabled: Ref<boolean> | ComputedRef<boolean> = noopRef,
    /**
     * Flat flag — when `true`, `elevationClasses` / `elevationStyles`
     * resolve to empty (no shadow). Bridges the existing `useElevation`
     * second-arg contract so Card / Btn can pass their `props.flat`
     * boolean without losing the "flat overrides elevation" behaviour.
     */
    flat: Ref<boolean> | ComputedRef<boolean> = noopRef,
    /**
     * #1654 — `false` stops `status` from forcing the colour axis. The component
     * then owns its status surface through its own `--{name}--{status}---bg/fg`
     * tokens, and an explicit `color` / `bgColor` wins. Default `true` keeps
     * every other consumer unchanged.
     */
    statusForcesIntent: boolean = true,
) {
    // ── Status overrides color/bgColor (non-overridable by props) ────
    // A `status` ('success' | 'info' | 'warning' | 'error') carries its
    // own semantic surface: it forces the matching feedback intent on the
    // color axis and WINS over any `color` / `bgColor` the consumer passed
    // — otherwise the status would be cosmetically pointless. `error` maps
    // to the `danger` intent (TStatus uses `error`, TIntent uses `danger`).
    const statusToIntent: Record<string, TColor> = {
        success: 'success',
        info: 'info',
        warning: 'warning',
        error: 'danger'
    }
    const statusIntent = computed<TColor | undefined>(() => {
        const status = statusForcesIntent ? (props as TStateEffectProps & { status?: string }).status : undefined
        return status ? (statusToIntent[status] ?? (status as TColor)) : undefined
    })

    // ── Effective per-axis values (computed, swap on state) ──────────
    const baseColor   = pickEffective<TColor>(() => props.color, isHover, isActive, hoverState, activeState, 'color')
    const baseBgColor = pickEffective<TColor>(() => props.bgColor, isHover, isActive, hoverState, activeState, 'bgColor')
    // When a status is active, drop the consumer's foreground so the bg
    // intent auto-pairs its own contrasting text, and force the bg intent.
    const color    = computed<TColor | undefined>(() => statusIntent.value ? undefined : baseColor.value)
    const bgColor  = computed<TColor | undefined>(() => statusIntent.value ?? baseBgColor.value)
    const border   = pickEffective(() => props.border, isHover, isActive, hoverState, activeState, 'border')
    const rounded  = pickEffective(() => props.rounded, isHover, isActive, hoverState, activeState, 'rounded')
    const elevation = pickEffective(() => props.elevation, isHover, isActive, hoverState, activeState, 'elevation')
    const padding  = pickEffective(() => props.padding, isHover, isActive, hoverState, activeState, 'padding')
    const margin   = pickEffective(() => props.margin, isHover, isActive, hoverState, activeState, 'margin')
    const gap      = pickEffective<boolean | number | string>(
        () => props.gap, isHover, isActive, hoverState, activeState, 'gap',
    )
    /*********************************************************
     * Axes 9 and 10 — opacity, borderColor (ADR-005 lot 3)
     *
     * @description
     * `opacity` is the half of `OrigamBtn`'s `plain` variant a preset
     * could not express: `{ opacity: 70, hover: { opacity: 100 } }`.
     *
     * @description
     * `borderColor` was ALREADY forwarded to `useBorder` below, but read
     * straight from `props` and documented as "not state-swappable".
     * That held while no state override could name it; `outlined
     * --active` paints a border-COLOUR, so the getter now reads the
     * resolved ref instead.
     *
     * @description
     * Behaviour is unchanged for every existing consumer: `pickEffective`
     * falls back to `props.borderColor` whenever neither state override
     * names the key, which is every call site today.
     ********************************************************/
    const opacity  = pickEffective(() => props.opacity, isHover, isActive, hoverState, activeState, 'opacity')
    const restBorderColor = pickEffective(
        () => props.borderColor, isHover, isActive, hoverState, activeState, 'borderColor',
    )

    /*********************************************************
     * tonal (#1744)
     *
     * @description
     * Intent painted by the tonal form: first intent among status, bgColor and
     * color (an explicit `bgColor` / `color` beats `status` when the component
     * opted out of `statusForcesIntent`, like #1654). `undefined` when `tonal`
     * is off or that intent has no `bgSubtle` rung.
     ********************************************************/
    const tonalTokens = computed(() => {
        if (!props.tonal) return null
        const status = (props as TStateEffectProps & { status?: string }).status
        const fromStatus = status ? (statusToIntent[status] ?? status) : undefined
        const pool = statusForcesIntent
            ? [fromStatus, baseBgColor.value, baseColor.value]
            : [baseBgColor.value, baseColor.value, fromStatus]
        const intent = pool.find(isIntent) as TIntent | undefined

        return intent ? tonalTokensForIntent(intent) : null
    })
    // An explicit `borderColor` (prop or state override) wins over the tonal border.
    const borderColor = computed(() => restBorderColor.value ?? tonalTokens.value?.border)

    // ── Color axis (preserved verbatim from useColorEffect) ──────────
    // Helper: same intent on the override slot is equivalent to no
    // override → bump to bgHover / bgActive rung (canonical -20 % / -30 %
    // darken). Matches the rule introduced in commit d62cc4e.
    const sameIntent = (a: TColor | undefined | null, b: TColor | undefined | null) => {
        return !!a && !!b && a === b && isIntent(a)
    }

    const colorClasses = computed<string[]>(() => {
        // Bypass utility layer in hover/active/disabled — resolved token
        // is no longer the resting `--origam-color__action--*---bg`.
        if (isHover.value || isActive.value || isDisabled.value || tonalTokens.value) return []

        const classes: string[] = []
        const bgVal = bgColor.value
        const fgVal = color.value

        if (bgVal && isUtilityIntent(bgVal)) classes.push(`origam--bg-${bgVal}`)
        if (fgVal && isUtilityIntent(fgVal)) classes.push(`origam--color-${fgVal}`)

        return classes
    })

    const colorStyles = computed<string[]>(() => {
        void isDisabled.value // accepted for API symmetry; disabled is an opacity veil, not a token swap

        // Display priority: normal → active → HOVER. Hover takes precedence
        // over active, so a simultaneous press+hover lands on the hover
        // surface (matches `pickEffective`).
        const hoverHasOwnBg  = hoverState.value?.bgColor != null && !sameIntent(hoverState.value.bgColor, props.bgColor)
        const activeHasOwnBg = activeState.value?.bgColor != null && !sameIntent(activeState.value.bgColor, props.bgColor)

        const bgRole = resolveBgRole(isHover.value, isActive.value, hoverHasOwnBg, activeHasOwnBg)

        const tonal = tonalTokens.value
        if (tonal) {
            // A CUSTOM `color` (hex, `var()`) keeps painting the text; an intent `color`
            // (a theme often pins one on the component) never overrides the tonal text.
            const customFg = color.value && !isIntent(color.value) ? resolveForeground(color.value, undefined, null) : null
            const fgDecl = customFg ?? `color: ${tonal.fg}`
            return [`background-color: ${tonal.bg}`, fgDecl]
        }

        const { bgDecl, bgIntentFg } = resolveBackground(bgColor.value, bgRole)
        const fgDecl = resolveForeground(color.value, bgColor.value, bgIntentFg)

        const styles: string[] = []
        if (bgDecl) styles.push(bgDecl)
        if (fgDecl) styles.push(fgDecl)
        return styles
    })

    // ── Other axes — delegate to existing composables via Ref overloads
    // Border goes through the props-object overload (not the bare Ref) so
    // the standalone `borderColor` / `borderStyle` props are honoured in
    // addition to the state-resolved `border` shorthand. The shorthand
    // stays state-aware via the reactive getter (same pattern as
    // padding / margin); `borderColor` / `borderStyle` — and the per-side
    // `borderTop`/`borderRight`/`borderBottom`/`borderLeft` (+ `*Color`)
    // props from issue #215, plus the logical-axis `borderBlock` /
    // `borderInline` props — are not state-swappable, so they read
    // straight from the base props. Forwarding these was the same "declared
    // but never read" bug the ticket fixes at the `useBorder` level: without
    // this explicit pass-through, any consumer of `useStateEffect` (Card,
    // Sheet, …) would have the props typed on `IBorderProps` yet silently
    // dropped before reaching `useBorder`. `borderBlock` / `borderInline`
    // hit exactly this gap a second time: `useBorder` itself was fixed to
    // read them, but this curated getter list was never updated to forward
    // them, so every one of the ~30 components routed through
    // `useStateEffect` (Card, Btn, Sheet, Alert, …) still silently dropped
    // them even after that fix.
    /*********************************************************
     * #1013 — LES 8 CLES LOGIQUES PAR COTE
     *
     * @description
     * ⛔ `borderBlockStart` / `borderBlockEnd` / `borderInlineStart` /
     * `borderInlineEnd` + leurs 4 jumelles `*Color` ont ete ajoutees ici
     * DANS LE MEME COMMIT ou `useBorder` a appris a les lire.
     * @description
     * Deliberement : le faire en deux commits est exactement comment
     * `borderBlock` / `borderInline` sont devenus la DEUXIEME instance du
     * defaut decrit juste au-dessus.
     * @description
     * Mesure : 22 a 23 interfaces de composant atteignent `useBorder`
     * UNIQUEMENT via ce sac de getters, sans jamais appeler le composable
     * en direct. Une cle manquante ici est donc une prop inerte sur tous
     * ces composants — sans erreur, sans avertissement, et avec un
     * type-check vert.
     * @description
     * Epingle par
     * `packages/tests/TU/components/Card/OrigamCard.border-logical-side.spec.ts`,
     * qui mesure a travers un composant MONTE et non a travers le
     * composable : c'est le seul niveau ou cette omission est observable.
     * Verifie en A/B — getters retires, 14 des 16 tests de ce spec
     * tombent, alors que les 40 tests du spec de composable restent verts.
     *
     * @description
     * ⛔ SI TU AJOUTES UNE PROP A `IBorderProps`, AJOUTE SON GETTER ICI.
     * Cette liste est curee a la main et rien ne la derive de l'interface
     * — c'est la cause racine des trois instances. La surface complete est
     * enumeree une seule fois dans `BORDER_PROP_KEYS`
     * (`consts/Commons/border.const.ts`) : diffe ce sac contre elle.
     ********************************************************/
    const { borderClasses, borderStyles }       = useBorder(
        reactive({
            get border () { return border.value },
            get borderColor () { return borderColor.value },
            get borderStyle () { return props.borderStyle },
            get borderBlock () { return props.borderBlock },
            get borderInline () { return props.borderInline },
            get borderBlockStart () { return props.borderBlockStart },
            get borderBlockEnd () { return props.borderBlockEnd },
            get borderInlineStart () { return props.borderInlineStart },
            get borderInlineEnd () { return props.borderInlineEnd },
            get borderTop () { return props.borderTop },
            get borderRight () { return props.borderRight },
            get borderBottom () { return props.borderBottom },
            get borderLeft () { return props.borderLeft },
            get borderTopColor () { return props.borderTopColor },
            get borderRightColor () { return props.borderRightColor },
            get borderBottomColor () { return props.borderBottomColor },
            get borderLeftColor () { return props.borderLeftColor },
            get borderBlockStartColor () { return props.borderBlockStartColor },
            get borderBlockEndColor () { return props.borderBlockEndColor },
            get borderInlineStartColor () { return props.borderInlineStartColor },
            get borderInlineEndColor () { return props.borderInlineEndColor },
        }) as IBorderProps,
    )
    // Rounded goes through the props-object overload (not the bare Ref) for
    // the same reason border does: the `Ref` overload carries ONLY the
    // `rounded` shorthand scalar, so the per-corner `roundedTopLeft` /
    // `roundedTopRight` / `roundedBottomLeft` / `roundedBottomRight` props
    // were structurally unreachable — every component routed through
    // `useStateEffect` (Card, Btn, Sheet, Alert, …) dropped them even once
    // `useRounded` learned to read them. This is the third instance of the
    // exact same "curated getter list was never updated" bug (border per-side
    // → borderBlock/borderInline → here); the shorthand stays state-aware via
    // the reactive getter, the corners read straight from the base props
    // (they are not state-swappable). The four LOGICAL corners
    // (`roundedStartStart` & co, issue #1013) are forwarded alongside the
    // physical ones for the same reason, and would have been the FOURTH
    // instance had they been left out — see the count warning on the
    // padding bag below, which applies verbatim here.
    const { roundedClasses, roundedStyles }     = useRounded(
        reactive({
            get rounded () { return rounded.value },
            get roundedTopLeft () { return props.roundedTopLeft },
            get roundedTopRight () { return props.roundedTopRight },
            get roundedBottomLeft () { return props.roundedBottomLeft },
            get roundedBottomRight () { return props.roundedBottomRight },
            get roundedStartStart () { return props.roundedStartStart },
            get roundedStartEnd () { return props.roundedStartEnd },
            get roundedEndStart () { return props.roundedEndStart },
            get roundedEndEnd () { return props.roundedEndEnd },
        }) as IRoundedProps,
    )
    const { elevationClasses, elevationStyles } = useElevation(
        elevation as Ref<number | string | undefined>,
        flat as Ref<boolean>,
    )
    // `usePadding` / `useMargin` consume an `IPaddingProps` / `IMarginProps`
    // and read `props.padding` / `props.margin` inside `computed`s. If we
    // pass a plain literal (`{ padding: padding.value }`), Vue captures
    // the value once at call time and downstream computeds never re-run
    // when `padding` changes — which is exactly what happens on
    // hover/active swaps. Wrap with a `reactive` getter so the read goes
    // through the ref every time, preserving the dependency chain.
    //
    /*********************************************************
     * Forwarding the directional padding / margin props
     *
     * @description
     * They are NOT state-swappable — there is no `hoverState.paddingTop` —
     * so they read straight from the base props. They must still be
     * forwarded EXPLICITLY: a getter bag only exposes the keys it NAMES,
     * so omitting one silently drops it for every component routed through
     * `useStateEffect`, exactly as happened to `borderBlock` /
     * `borderInline` above.
     *
     * @description
     * ⛔ THE COUNT IS LOAD-BEARING, AND THIS NOTE HAS BEEN WRONG BEFORE.
     * It read "all 12" (6 padding + 6 margin) until issue #1013 added the
     * four logical-per-side props to each interface. It is now 20 — ten
     * per axis. Add a directional prop to `IPaddingProps` or
     * `IMarginProps`, and ADD ITS GETTER HERE IN THE SAME COMMIT.
     *
     * @description
     * Nothing type-checks this: the bag is cast `as IPaddingProps`, so a
     * missing key is not a compile error. Measured on the #1013 delivery —
     * with the four `padding*Start|End` getters deleted,
     * `pnpm -F origam type-check` still exits 0 while the props emit
     * nothing on 30 components.
     *
     * @description
     * The defence is
     * `packages/tests/TU/composables/Commons/state-effect-directional-forwarding.spec.ts`,
     * which derives its expectations from the MAPS rather than from a
     * hand-typed list — so it reddens by itself on the next omission and
     * names the offending prop, instead of documenting the bug after the
     * fact.
     ********************************************************/
    const { paddingClasses, paddingStyles }     = usePadding(
        reactive({
            get padding () { return padding.value },
            get paddingTop () { return props.paddingTop },
            get paddingRight () { return props.paddingRight },
            get paddingBottom () { return props.paddingBottom },
            get paddingLeft () { return props.paddingLeft },
            get paddingBlock () { return props.paddingBlock },
            get paddingInline () { return props.paddingInline },
            get paddingInlineStart () { return props.paddingInlineStart },
            get paddingInlineEnd () { return props.paddingInlineEnd },
            get paddingBlockStart () { return props.paddingBlockStart },
            get paddingBlockEnd () { return props.paddingBlockEnd },
        }) as IPaddingProps,
    )
    const { marginClasses, marginStyles }       = useMargin(
        reactive({
            get margin () { return margin.value },
            get marginTop () { return props.marginTop },
            get marginRight () { return props.marginRight },
            get marginBottom () { return props.marginBottom },
            get marginLeft () { return props.marginLeft },
            get marginBlock () { return props.marginBlock },
            get marginInline () { return props.marginInline },
            get marginInlineStart () { return props.marginInlineStart },
            get marginInlineEnd () { return props.marginInlineEnd },
            get marginBlockStart () { return props.marginBlockStart },
            get marginBlockEnd () { return props.marginBlockEnd },
        }) as IMarginProps,
    )

    // Gap support: there's no `useGap` composable today. Emit an inline
    // style when the override is present (and a runtime gap class if we
    // ever expose one). For now we just emit the style declaration.
    const gapStyles = computed<string[]>(() => {
        const v = gap.value
        if (v == null || v === false) return []
        if (typeof v === 'number') return [`gap: ${v}px`]
        if (v === true) return []
        return [`gap: ${v}`]
    })
    const gapClasses = computed<string[]>(() => [])

    /*********************************************************
     * Opacity axis
     *
     * @description
     * Delegates to `useOpacity` through the same `reactive` getter pattern
     * padding / margin use.
     *
     * @description
     * A plain literal (`{ opacity: opacity.value }`) would capture the
     * value once at call time and never re-run on a hover/active swap —
     * precisely the state change this axis exists for.
     ********************************************************/
    const { opacityClasses, opacityStyles } = useOpacity(
        reactive({
            get opacity () { return opacity.value },
        }) as IOpacityProps,
    )

    return {
        // Resolved scalar refs (so consumers can read the effective value)
        color,
        bgColor,
        border,
        rounded,
        elevation,
        padding,
        margin,
        gap,
        opacity,
        borderColor,

        // Per-axis classes + styles (state-aware)
        colorClasses,
        colorStyles,
        borderClasses,
        borderStyles,
        roundedClasses,
        roundedStyles,
        elevationClasses,
        elevationStyles,
        paddingClasses,
        paddingStyles,
        marginClasses,
        marginStyles,
        gapClasses,
        gapStyles,
        opacityClasses,
        opacityStyles,
    }
}

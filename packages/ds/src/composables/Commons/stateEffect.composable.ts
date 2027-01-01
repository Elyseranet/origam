import { computed, reactive } from 'vue'
import type { ComputedRef, Ref } from 'vue'

import { useBorder } from './border.composable'
import { useElevation } from './elevation.composable'
import { useMargin } from './margin.composable'
import { useOpacity } from './opacity.composable'
import { usePadding } from './padding.composable'
import { useRounded } from './rounded.composable'

import { parseBorderPositionValue } from '../../utils/Commons/border.util'
import { track } from '../../utils/Commons/commons.util'
import { isIntent, tonalTokensForIntent } from '../../utils/Commons/color.util'
import { isGradient } from '../../utils/Commons/gradient.util'
import { resolveColorClasses, resolveColorStyles } from '../../utils/Commons/color-effect.util'

import type { IBorderProps } from '../../interfaces/Commons/border.interface'
import type { IMarginProps } from '../../interfaces/Commons/margin.interface'
import type { IOpacityProps } from '../../interfaces/Commons/opacity.interface'
import type { IPaddingProps } from '../../interfaces/Commons/padding.interface'
import type { IRoundedProps } from '../../interfaces/Commons/rounded.interface'
import type { IActiveState, IHoverState, IStateEffectOptions } from '../../interfaces/Commons/state-effect.interface'

import type { TBgFgRole, TColor } from '../../types/Commons/color.type'
import type { TStateEffectProps } from '../../types/Commons/state-effect.type'

/*********************************************************
 * pickEffective
 *
 * @description
 * Effective value of one axis, in this order: the hover state when hovered,
 * the active state when active, then the resting value.
 *
 * @description
 * ⛔ `hover` outranks `active`, here as in `resolveBgRole` and
 * `useColorEffect`: hovering a pressed or selected element shows the hover
 * surface.
 ********************************************************/
function pickEffective<T> (
    /*********************************************************
     * Resting value as a getter
     *
     * @description
     * ⛔ Read at the call site, `props.color` would be captured at setup and
     * the default branch would never see it change.
     ********************************************************/
    rest: () => T | undefined,
    isHover: Ref<boolean> | ComputedRef<boolean>,
    isActive: Ref<boolean> | ComputedRef<boolean>,
    hoverState: ComputedRef<IHoverState | undefined>,
    activeState: ComputedRef<IActiveState | undefined>,
    key: keyof IHoverState,
): ComputedRef<T | undefined> {
    return computed(() => {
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

/*********************************************************
 * resolveBgRole
 *
 * @description
 * Same order as `pickEffective`: hover wins over active.
 ********************************************************/
function resolveBgRole (isHover: boolean, isActive: boolean, hoverHasOwnBg: boolean, activeHasOwnBg: boolean): TBgFgRole {
    if (isHover && !hoverHasOwnBg) return 'hover'
    if (isActive && !activeHasOwnBg) return 'active'
    return 'default'
}

/*********************************************************
 * useStateEffect
 *
 * @description
 * One composable for the visual axes a surface component repeats (color, bgColor, border,
 * borderColor, rounded, elevation, padding, margin, gap, opacity), resolved state-aware from
 * the hover, active and disabled states, each with classes and styles.
 *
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
 *
 * @param statusForcesIntent Let the `status` prop override the
 * colors; `true` by default.
 * @param isPreset Tells whether a prop value comes from a variant
 * preset.
 ********************************************************/
export function useStateEffect (
    props: TStateEffectProps,
    isHover: Ref<boolean> | ComputedRef<boolean> = noopRef,
    isActive: Ref<boolean> | ComputedRef<boolean> = noopRef,
    hoverState: ComputedRef<IHoverState | undefined> = computed(() => undefined),
    activeState: ComputedRef<IActiveState | undefined> = computed(() => undefined),
    isDisabled: Ref<boolean> | ComputedRef<boolean> = noopRef,
    {flat = noopRef, statusForcesIntent = true, isPreset = () => false}: IStateEffectOptions = {},
) {
    /*********************************************************
     * Status
     *
     * @description
     * A `status` forces its feedback intent and wins over any `color` or
     * `bgColor` of the consumer. `error` maps to the `danger` intent.
     ********************************************************/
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

    /*********************************************************
     * Effective values
     *
     * @description
     * One computed per axis, swapped on state.
     ********************************************************/
    const baseColor   = pickEffective<TColor>(() => props.color, isHover, isActive, hoverState, activeState, 'color')
    const baseBgColor = pickEffective<TColor>(() => props.bgColor, isHover, isActive, hoverState, activeState, 'bgColor')
    /*********************************************************
     * Foreground under a status
     *
     * @description
     * The consumer's text colour is dropped, so that the background intent
     * pairs its own contrasting text.
     ********************************************************/
    const isPresetBg = computed(() => isPreset('bgColor') && baseBgColor.value === props.bgColor)
    const isPresetColorYielding = computed(() => {
        return !!baseBgColor.value && !isPresetBg.value && isPreset('color') && baseColor.value === props.color
    })
    const color    = computed<TColor | undefined>(() => {
        return statusIntent.value || isPresetColorYielding.value ? undefined : baseColor.value
    })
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
        const intent = pool.find(isIntent)

        return intent ? tonalTokensForIntent(intent) : null
    })
    /*********************************************************
     * borderColor
     *
     * @description
     * An explicit value, from the prop or a state, wins over the tonal border.
     ********************************************************/
    const borderColor = computed(() => {
        if (isPreset('borderColor') && restBorderColor.value === props.borderColor) {
            if (tonalTokens.value) return tonalTokens.value.border
            if (typeof border.value === 'string' && parseBorderPositionValue(border.value)?.color) return undefined
        }

        return restBorderColor.value ?? tonalTokens.value?.border
    })

    /*********************************************************
     * sameIntent
     *
     * @description
     * The same intent on the state override counts as no override: the surface
     * then takes the hover or active rung (-20 % or -30 %).
     ********************************************************/
    const sameIntent = (a: TColor | undefined | null, b: TColor | undefined | null) => {
        return !!a && !!b && a === b && isIntent(a)
    }

    const colorClasses = computed<string[]>(() => {
        if (isHover.value || isActive.value || isDisabled.value || tonalTokens.value) return []

        return resolveColorClasses(color.value, bgColor.value)
    })

    const colorStyles = computed<string[]>(() => {
        track(isDisabled.value)

        const hoverHasOwnBg  = hoverState.value?.bgColor != null && !sameIntent(hoverState.value.bgColor, props.bgColor)
        const activeHasOwnBg = activeState.value?.bgColor != null && !sameIntent(activeState.value.bgColor, props.bgColor)

        const bgRole = isPresetBg.value && !statusIntent.value
            ? 'default'
            : resolveBgRole(isHover.value, isActive.value, hoverHasOwnBg, activeHasOwnBg)

        const tonal = tonalTokens.value
        if (tonal) {
            /*********************************************************
             * customFg
             *
             * @description
             * A custom `color` (hex, `var()`) keeps painting the text. An
             * intent, which a theme often pins on the component, never
             * overrides the tonal text.
             ********************************************************/
            const customFg = color.value && !isIntent(color.value) && !isGradient(color.value)
                ? resolveColorStyles(color.value, undefined, 'default')[0]
                : null
            const fgDecl = customFg ?? `color: ${tonal.fg}`
            return [`background-color: ${tonal.bg}`, fgDecl]
        }

        return resolveColorStyles(color.value, bgColor.value, bgRole)
    })

    /*********************************************************
     * Border through the props object
     *
     * @description
     * The bare Ref overload only carries the shorthand. The props object also
     * carries `borderColor`, `borderStyle`, the sides and the logical axes.
     * The shorthand stays state-aware through its getter; the others are not
     * state-swappable and read the base props.
     *
     * @description
     * ⛔ The getter list must name every prop of `IBorderProps`. A missing one
     * is typed, accepted, and silently dropped for every component routed
     * through `useStateEffect`.
     ********************************************************/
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
    /*********************************************************
     * Rounded through the props object
     *
     * @description
     * Same reason as the border: the Ref overload only carries the shorthand,
     * so the four physical corners and the four logical ones would be
     * unreachable. ⛔ Every corner of `IRoundedProps` must be named here.
     ********************************************************/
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
    /*********************************************************
     * Reactive getters for padding and margin
     *
     * @description
     * ⛔ A plain literal (`{ padding: padding.value }`) would capture the value
     * once, and the computeds downstream would never re-run on a hover or
     * active swap.
     ********************************************************/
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
     * `npm run type-check -w origam` still exits 0 while the props emit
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

    /*********************************************************
     * gapStyles
     *
     * @description
     * There is no `useGap` composable: the gap is emitted inline, without a
     * class.
     ********************************************************/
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

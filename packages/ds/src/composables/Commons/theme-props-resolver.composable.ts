/*********************************************************
 * Theme props resolver (ADR-005)
 *
 * @description
 * ⛔ INVISIBLE MACHINERY. If a component's prop resolves to a value written
 * nowhere in that component's own file, it came from here.
 *
 * @description
 * `createOrigam()` installs one global `beforeCreate` mixin. For every
 * instance, it replaces the prop slots named by a theme, an ancestor
 * provider or a variant preset with an accessor on `instance.props`, the
 * very object a compiled template reads (`__props.x`). Script and template
 * therefore always read the same value, and no component has to opt in.
 *
 * @description
 * A global mixin also reaches the components another component renders from
 * its own template, which a provider walking its own slot content cannot.
 ********************************************************/

/*********************************************************
 * Why the setter matters
 *
 * @description
 * ⛔ Do NOT remove it. On every parent re-render Vue writes
 * `props[key] = value`, for a new value as well as for the default it
 * resolves again when the parent stops passing the prop. In strict mode, an
 * accessor without a setter throws at that first write.
 *
 * @description
 * The setter stores that write in `fallbackValue`, which so always holds
 * what the prop would be with no theme: no special case is needed for
 * boolean casting, function props or a prop that is no longer passed.
 ********************************************************/

/*********************************************************
 * Why this is a shallowRef
 *
 * @description
 * ⛔ Of the values the getter can return, only the injected defaults are
 * reactive by themselves. `instance.vnode.props` is a plain object Vue never
 * tracks, and a closure variable is tracked by nothing. Without the
 * `shallowRef`, a `computed()` on a themed prop keeps its first value when
 * the PARENT changes it. A direct read in the template hides the problem,
 * because the parent's patch runs the render again anyway.
 *
 * @description
 * Do not turn it into one `computed()` per prop: measured, it gains nothing,
 * and ADR-005 rejected a per-prop pass over the whole surface (+42.6 % on
 * mount). The `shallowRef` costs about 1 %, as it only exists for the keys
 * someone names.
 ********************************************************/

/*********************************************************
 * Why the passed value is a SNAPSHOT
 *
 * @description
 * ⛔ Never read `instance.vnode.props` live in the getter. Vue's reactive
 * `set` trap reads the old value THROUGH the getter, then triggers only if it
 * changed. At that point `instance.vnode` is already the new vnode: a live
 * read returns the new value, the trap sees no change, and the key is never
 * triggered.
 *
 * @description
 * The readers this breaks are the `watch(() => props.x)` created in
 * `setup()`: their first read runs before `beforeCreate` patches the slot, so
 * the proxy key is the only dependency they hold.
 *
 * @description
 * The snapshot cannot drift: Vue writes `props[key]` for every key it
 * resolves, so the setter sees every change.
 ********************************************************/

/*********************************************************
 * Known gap: a `watch()` created in `setup()` and a theme swap
 *
 * @description
 * ⛔ Such a watcher fires for a value coming from the parent, not for a theme
 * swap alone: a swap writes no prop, so the proxy key is not triggered. Watch
 * the active theme and mode next to the prop, as `OrigamMasonry` and
 * `OrigamTextareaField` do. A `computed()`, a render function or a `watch()`
 * created in `onMounted()` is not affected.
 *
 * @description
 * Vue offers no app-wide, per-instance hook that runs before `setup()`, so
 * the accessor cannot be installed earlier. A factory `default` on a mixin
 * prop does run earlier, but there `getCurrentInstance()` is the PARENT and
 * the raw props are still empty. Wrapping the `setup` of the DS components
 * would leave out the consumer's own components, which a theme can name too.
 *
 * @description
 * Writing a sentinel through the proxy would close the gap, at the price of a
 * second dependency on Vue internals. An `it.fails` test in
 * `theme-props-resolver.spec.ts` pins the current behaviour.
 ********************************************************/

/*********************************************************
 * Known limitation: a prop read once, synchronously, in `setup()`
 *
 * @description
 * ⛔ `beforeCreate` runs AFTER `setup()` has returned. A prop read at the top
 * level of `setup()`, outside a `computed()`, a watcher or the render
 * function, is captured before the slot is patched: the theme never reaches
 * it, and nothing warns. Defer the read, or use `useDefaults()`, which does
 * not have this limitation.
 ********************************************************/

/*********************************************************
 * Cost
 *
 * @description
 * Only the keys that a theme, an ancestor provider or a variant preset names
 * are patched. Any other instance leaves the hook after a few lookups, so the
 * cost does not grow with the number of components or of declared props.
 ********************************************************/

/*********************************************************
 * Pinned Vue internal
 *
 * @description
 * ⛔ READ BEFORE UPGRADING VUE. Redefining a slot of `instance.props` is not
 * a documented API. It relies on three things: `instance.props` accepts
 * `Object.defineProperty`, `updateProps` writes through a plain
 * `props[key] = value`, and `getCurrentInstance()` / `inject()` work inside
 * `beforeCreate`.
 *
 * @description
 * If `theme-props-resolver.spec.ts` fails after an upgrade, do not silence
 * it: check the mechanism against the new Vue, or go back to the alternative
 * documented in ADR-005, `useDefaults()` in every component.
 ********************************************************/

import { type App, type ComponentInternalInstance, getCurrentInstance, inject, ref, type Ref, shallowRef } from 'vue'

import { ORIGAM_DEFAULTS_KEY } from '../../consts/Commons/defaults.const'
import { THEME_VARIANTS_KEY, VARIANT_PROP_KEY } from '../../consts/Commons/variant-preset.const'
import type { IDefault } from '../../interfaces/DefaultsProvider/defaults-provider.interface'
import type { TVariantPresetRegistry, TVariantPresetTable } from '../../types/Commons/variant-preset.type'
import { THEME_RESOLVED_KEYS } from './passedProps.composable'
import { camelize, mergeDeep } from '../../utils/Commons/commons.util'
import { warnUnsupportedProp } from '../../utils/Commons/color.util'
import { getCurrentInstanceName } from '../../utils/Commons/getCurrentInstance.util'

/*********************************************************
 * themedPropKeysUnion
 *
 * @description
 * Compute the set of prop keys, per component name (plus the special
 * `'global'` key), that AT LEAST ONE registered theme names in its
 * `components` block.
 *
 * @description
 * Scoped to the UNION across every theme `createOrigam` installs — not just
 * the brand×mode active at mount. A prop named only by a theme that becomes
 * active LATER (via a runtime brand switch) still needs interception wired
 * up from the start, or it will never update after the switch (verified gap
 * in ADR-005: `rounded` stayed `'none'` after swapping to a theme that was
 * the first to name it).
 *
 * @description
 * Pure — no Vue/DOM access — so it is called once, synchronously, at
 * `createOrigam()` install time.
 ********************************************************/
export function themedPropKeysUnion (themes: IDefault[]): Map<string, Set<string>> {
    const union = new Map<string, Set<string>>()

    for (const componentDefaults of themes) {
        for (const componentName in componentDefaults) {
            const propsForComponent = componentDefaults[componentName]
            if (!propsForComponent) continue

            let keys = union.get(componentName)
            if (!keys) {
                keys = new Set<string>()
                union.set(componentName, keys)
            }
            for (const propKey in propsForComponent) {
                keys.add(propKey)
            }
        }
    }

    return union
}

/*********************************************************
 * resolveVariantPresetRegistry
 *
 * @description
 * ADR-005 D4 — collapse les tables de presets que le DS livre avec celles
 * que les themes enregistres redefinissent, en un seul registre.
 *
 * @description
 * Un theme retune ce que `outlined` VEUT DIRE en changeant des valeurs de
 * PROPS, et ne descend aux `vars` / `cssVars` que pour ce que les props
 * n'expriment pas. C'est ce qui reconcilie les variants avec la regle
 * PROPS-D'ABORD : le seul API du DS qui la violait structurellement.
 *
 * @description
 * `variants` est un FRERE de `components`, pas une cle imbriquee dedans.
 * `components` est type `IDefault` (composant -> map de props) ; y nicher
 * un niveau de variant rendrait `{ 'origam-btn': { outlined: … } }`
 * ambigu avec un prop qui s'appellerait litteralement `outlined`.
 *
 * @description
 * Fusion par `mergeDeep`, celui-la meme que `provideDefaults` utilise —
 * le theme gagne, prop par prop. Consequence a connaitre : un preset
 * d'ETAT (`active: { … }`, autorise par Q3) est donc FUSIONNE et non
 * remplace, comme l'est deja un bloc `components` de theme. Une marque qui
 * veut effacer une cle d'etat la repose explicitement.
 *
 * @description
 * Pure — aucun acces Vue/DOM — donc appelee une fois, synchronement, a
 * l'installation par `createOrigam()`, comme `themedPropKeysUnion`.
 *
 * @description
 * ⛔ Le resultat melange TOUTES les marques : il ne sert qu'a l'union des cles
 * a intercepter, jamais a lire une valeur (#1017).
 ********************************************************/
export function resolveVariantPresetRegistry (
    shipped: TVariantPresetRegistry,
    themeVariants: Array<TVariantPresetRegistry | undefined>
): TVariantPresetRegistry {
    let out: Record<string, unknown> = { ...shipped }

    for (const variants of themeVariants) {
        out = mergeDeep(out, variants as Record<string, unknown>)
    }

    return out as TVariantPresetRegistry
}

/*********************************************************
 * passedPropValue
 *
 * @description
 * The value the parent EXPLICITLY bound for `key` on a given vnode, or
 * `undefined` when it bound nothing — or bound `undefined` itself, which
 * deliberately does NOT count as "passed" and falls through to the theme
 * (mirrors `usePassedProps()`).
 *
 * @description
 * Matches both the camelCase key and its raw (possibly hyphenated) template
 * spelling, because `vnode.props` holds keys exactly as the template wrote
 * them while `instance.props` holds them camelized.
 *
 * @description
 * Called only from the accessor's SETTER — never from its getter. See
 * "Why the passed value is a snapshot" at the top of this file.
 ********************************************************/
function passedPropValue (vnodeProps: Record<string, unknown> | null, key: string): unknown {
    if (!vnodeProps) return undefined

    for (const rawKey in vnodeProps) {
        if (rawKey === key || camelize(rawKey) === key) return vnodeProps[rawKey]
    }

    return undefined
}

function addSetKeys (source: Set<string> | undefined, target: Set<string>): void {
    if (!source) return

    for (const key of source) target.add(key)
}

function addObjectKeys (source: Record<string, unknown> | undefined, target: Set<string>): void {
    if (!source) return

    for (const key in source) target.add(key)
}

/*********************************************************
 * addPresetKeys
 *
 * @description
 * ⛔ L'UNION PORTE SUR TOUS LES VARIANTS, jamais sur le seul variant actif
 * — exactement l'argument de `themedPropKeysUnion` pour les themes
 * enregistres. Le slot doit deja etre patche AVANT un basculement a
 * l'execution : `beforeCreate` ne se rejoue pas, donc une cle que seule la
 * valeur d'arrivee nomme ne serait jamais interceptee et le prop resterait
 * fige sur sa valeur de depart.
 * Non-regression : `variant-preset-resolver.spec.ts`, « basculement ».
 ********************************************************/
function addPresetKeys (presetTable: TVariantPresetTable | undefined, target: Set<string>): void {
    if (!presetTable) return

    for (const variantValue in presetTable) {
        for (const key in presetTable[variantValue]) target.add(key)
    }
}

/*********************************************************
 * collectTargetKeys
 *
 * @description
 * Two key sources, ONE mechanism. `themedKeysUnion` is static: the keys any
 * REGISTERED theme names. The injected defaults are filled at runtime by
 * `provideDefaults`, when a group component forwards its own props to its
 * children (`OrigamSelectionControlGroup` forwards `type`, `disabled`,
 * `name`…). Both write the same map, so both must widen the keys: otherwise a
 * forwarded prop only reaches the child's template when a theme happens to
 * name it too.
 *
 * @description
 * Returns `null` when nothing names the instance: it is the early-out.
 *
 * @description
 * ⛔ The variant preset table must widen the early-out too. With no theme
 * installed every other source is empty, and a preset shipped by the DS would
 * silently do nothing. Covered by `variant-preset-resolver.spec.ts`, « sans
 * aucun theme ».
 ********************************************************/
function collectTargetKeys (
    themedKeysUnion: Map<string, Set<string>>,
    defaults: Ref<IDefault>,
    name: string,
    presetTable: TVariantPresetTable | undefined
): Set<string> | null {
    const ownKeys = themedKeysUnion.get(name)
    const globalKeys = themedKeysUnion.get('global')

    const providerOwnKeys = defaults.value?.[name]
    const providerGlobalKeys = defaults.value?.global

    if (!ownKeys?.size && !globalKeys?.size && !providerOwnKeys && !providerGlobalKeys && !presetTable) return null

    const targetKeys = ownKeys ? new Set(ownKeys) : new Set<string>()

    addSetKeys(globalKeys, targetKeys)
    addObjectKeys(providerOwnKeys, targetKeys)
    addObjectKeys(providerGlobalKeys, targetKeys)

    addPresetKeys(presetTable, targetKeys)

    return targetKeys
}

/*********************************************************
 * readVariantPreset
 *
 * @description
 * Rend la valeur que le preset du variant ACTIF donne a `key`, ou
 * `undefined` s'il n'en donne aucune.
 *
 * @description
 * ⛔ CETTE FONCTION DOIT RESTER APPELEE DEPUIS LE GETTER, de facon
 * synchrone. La lecture de `rawProps[VARIANT_PROP_KEY]` passe par le proxy
 * `shallowReactive` : c'est elle qui ABONNE l'effet appelant a la cle
 * `variant`, et donc ce qui fait qu'un changement de variant re-resout les
 * props qui en dependent, sans watcher explicite. La deplacer hors de
 * l'execution synchrone du getter — dans un `computed` pose a
 * l'installation, par exemple — romprait cet abonnement en silence, et le
 * prop resterait fige sur le variant de depart.
 *
 * @description
 * `key !== VARIANT_PROP_KEY` est la garde anti-recursion : sans elle, le
 * getter de `variant` lirait `variant` pour se resoudre lui-meme. Voir
 * `VARIANT_PROP_KEY` dans `consts/Commons/variant-preset.const.ts`.
 * Non-regression : `variant-preset-resolver.spec.ts`, « table
 * pathologique ».
 ********************************************************/
function readVariantPreset (
    themeTable: TVariantPresetTable | undefined,
    presetTable: TVariantPresetTable | undefined,
    rawProps: Record<string, unknown>,
    key: string
): unknown {
    const activeVariant = key !== VARIANT_PROP_KEY && rawProps[VARIANT_PROP_KEY]

    return typeof activeVariant === 'string'
        ? themeTable?.[activeVariant]?.[key] ?? presetTable?.[activeVariant]?.[key]
        : undefined
}

/*********************************************************
 * patchThemedPropSlot
 *
 * @description
 * Installs the accessor for ONE key on `instance.props`. The getter and the
 * setter stay in the SAME closure, which is load-bearing: they share `wasPassed` (a `let` the setter
 * re-snapshots) and `fallbackValue` per key. Splitting them apart would
 * break the contract both halves are documented against.
 ********************************************************/
function patchThemedPropSlot (
    instance: ComponentInternalInstance,
    defaults: Ref<IDefault>,
    name: string,
    key: string,
    presetTable: TVariantPresetTable | undefined
): void {
    const rawProps = instance.props as Record<string, unknown>

    /*********************************************************
     * fallbackValue
     *
     * @description
     * Mirror of what Vue itself resolved (explicit value, or the
     * component's own `withDefaults()`). Kept LIVE by the setter
     * below — see "Why the setter matters" above.
     *
     * A `shallowRef`, NOT a plain closure variable: this is the
     * ONLY reactive dependency the getter can offer for the two
     * branches that read non-reactive sources. See "Why this is a
     * shallowRef" above before changing it back.
     ********************************************************/
    const fallbackValue = shallowRef(rawProps[key])

    /*********************************************************
     * passedValue
     *
     * @description
     * SNAPSHOT of what the parent explicitly bound for this key,
     * NOT a live read of `instance.vnode.props`. `undefined` means
     * "not passed" (a present-but-`undefined` binding included).
     * Refreshed by the setter, i.e. at the
     * exact moment Vue pushes a new resolution into this slot.
     *
     * ⛔ A LIVE read here silently kills Vue's OWN `trigger` for
     * this key — see "Why the passed value is a snapshot" above.
     * Do not "simplify" this back into the getter.
     ********************************************************/
    let wasPassed = passedPropValue(instance.vnode.props as Record<string, unknown> | null, key) !== undefined

    /*********************************************************
     * #1660 — lets `usePassedProps` ask "does this key come from the theme?".
     ********************************************************/
    let themedKeys = THEME_RESOLVED_KEYS.get(instance)
    if (!themedKeys) {
        themedKeys = new Map()
        THEME_RESOLVED_KEYS.set(instance, themedKeys)
    }
    themedKeys.set(key, () => !wasPassed && (
        defaults.value?.[name]?.[key] !== undefined || defaults.value?.global?.[key] !== undefined
    ))

    Object.defineProperty(rawProps, key, {
        configurable: true,
        enumerable: true,
        get () {
            /*********************************************************
             * fallback
             *
             * @description
             * Read FIRST and UNCONDITIONALLY, before any branch can
             * return early. This read is what subscribes the calling
             * effect — and it is the whole point of the shallowRef.
             * Vue writes this slot (`setFullProps` → `props[key] =
             * value`) on every parent re-render that changes an
             * explicit value, and again when a parent STOPS passing
             * a prop and Vue re-resolves the default. Without this
             * line, the branches below read sources Vue never
             * tracks, and nothing invalidates a `computed` built on
             * this prop.
             ********************************************************/
            const fallback = fallbackValue.value

            /*********************************************************
             * passe par le parent -> la valeur de VUE, pas la brute
             *
             * @description
             * ⛔ On rend `fallback`, jamais l'instantane brut. Les
             * deux nomment la meme intention du parent, mais
             * `fallback` est ce que VUE a RESOLU — casting inclus —
             * la ou l'instantane est le contenu litteral de
             * `vnode.props`, avant toute normalisation.
             *
             * @description
             * L'ecart n'est pas theorique : un ATTRIBUT BOOLEEN NU
             * (`<origam-card flat>`) compile en `flat: ''`. Vue
             * transforme cette chaine vide en `true` parce que le
             * prop est declare `type: Boolean` ; l'instantane, lui,
             * reste `''` — falsy. Rendre la brute revenait donc a
             * DEFAIRE le casting de Vue, et seulement pour les props
             * qu'un thème nomme : `<origam-card flat>` ne peignait
             * pas, alors que `<origam-card hover>` — meme forme,
             * prop non nommee par un thème, donc non interceptee —
             * peignait. Mesure et non-regression : issue #644,
             * `theme-props-boolean-attr-644.spec.ts`.
             *
             * @description
             * L'instantane garde son role — dire SI le parent a
             * passe la cle — et il doit rester un instantane, pour
             * la raison detaillee plus haut (« Why the passed value
             * is a SNAPSHOT »). Seule la VALEUR rendue change.
             ********************************************************/
            if (wasPassed) return fallback

            const componentDefaults = defaults.value?.[name]
            if (componentDefaults && componentDefaults[key] !== undefined) {
                return componentDefaults[key]
            }

            const globalDefaults = defaults.value?.global
            if (globalDefaults && globalDefaults[key] !== undefined) {
                return globalDefaults[key]
            }

            /*********************************************************
             * preset de variant — LE RANG LE PLUS FAIBLE
             *
             * @description
             * ADR-005, arbitrage Q2 du 2026-08-12, qui a INVERSE la
             * proposition de D2. Ordre du plus fort au plus faible :
             * prop du site d'appel > defaut de theme > PRESET >
             * `withDefaults`. Le preset s'insere donc ici : apres les
             * deux branches de theme ci-dessus, avant le `fallback` qui
             * porte la valeur de `withDefaults`.
             *
             * @description
             * Raison du mainteneur, verbatim : « rien n'oblige
             * l'utilisateur a garder le bgColor en ghost, il peut le
             * transformer en primary ». Un variant est une COMMODITE, pas
             * une identite que le DS defend ; ce qu'il doit garantir
             * appartient a un token ou a une prop, jamais a un preset.
             *
             * @description
             * ⛔ POURQUOI IL N'Y A AUCUNE LOGIQUE DE FUSION ICI. La
             * directive d'implementation de l'ADR est explicite : « si
             * l'implementation finit par ecrire une nouvelle logique de
             * merge pour les presets, elle a pris un mauvais virage ». Un
             * preset est la MEME chose qu'une config de theme, un rang
             * plus bas — donc une branche de plus dans le meme getter, et
             * rien d'autre.
             *
             * @description
             * ⛔ ET POURQUOI IL N'Y A QU'UN SEUL MIXIN. Deux
             * `Object.defineProperty` sur la meme cle se REMPLACENT en
             * silence : le second accesseur gagne et le rang que portait
             * le premier disparait sans erreur ni avertissement. Un
             * second mixin pour les presets perdrait donc soit le theme,
             * soit le preset, selon l'ordre d'installation. Le canal
             * preset vit dans ce getter-ci ou nulle part.
             *
             * @description
             * La lecture de `props.variant` passe par le proxy
             * `shallowReactive`, ce qui abonne l'effet appelant a la cle
             * `variant` : un changement de variant re-resout donc les
             * props qui en dependent, sans watcher explicite.
             *
             * @description
             * `key !== VARIANT_PROP_KEY` est la garde anti-recursion —
             * voir `VARIANT_PROP_KEY` dans
             * `consts/Commons/variant-preset.const.ts`.
             ********************************************************/
            const themeVariants = defaults.value?.[THEME_VARIANTS_KEY] as TVariantPresetRegistry | undefined

            return readVariantPreset(themeVariants?.[name], presetTable, rawProps, key) ?? fallback
        },
        set (value: unknown) {
            /*********************************************************
             * passedValue
             *
             * @description
             * ORDER MATTERS. `instance.vnode` is ALREADY the new
             * vnode when Vue writes this slot (`updateComponentPreRender`
             * assigns `instance.vnode = nextVNode` BEFORE calling
             * `updateProps`), so this is the correct moment — and
             * the only one — to re-snapshot. It must land BEFORE
             * the ref write, because that write is what fires
             * `flush: 'sync'` watchers synchronously; they would
             * otherwise read a stale snapshot.
             ********************************************************/
            wasPassed = passedPropValue(instance.vnode.props as Record<string, unknown> | null, key) !== undefined
            fallbackValue.value = value
        }
    })
}

/*********************************************************
 * installThemePropsResolver
 *
 * @description
 * Install the global `beforeCreate` hook described at the top of this file.
 * Called once by `createOrigam()` per app instance.
 *
 * @description
 * ⚠️ ALWAYS calls `app.mixin()`, even for an empty `themedKeysUnion`.
 *
 * @description
 * An `<origam-defaults-provider>`, or any group component that forwards props
 * to its children, fills the same defaults map at RUNTIME. Nothing at install
 * time tells whether one will ever mount, so an empty union does not mean
 * there is nothing to intercept.
 *
 * @description
 * `variantPresets` holds the VALUES the DS ships. `presetKeys` only widens the
 * KEYS to intercept with those of every installed theme: the values of
 * `theme.variants` are read from the active defaults, or one brand's variants
 * would paint all the others (#1017).
 ********************************************************/
export function installThemePropsResolver (
    app: App,
    themedKeysUnion: Map<string, Set<string>>,
    variantPresets: TVariantPresetRegistry = {},
    presetKeys: TVariantPresetRegistry = variantPresets
): void {
    app.mixin({
        beforeCreate () {
            /*********************************************************
             * instance
             *
             * @description
             * `getCurrentInstance()` (and `inject()` below) are valid here:
             * `finishComponentSetup` wraps the WHOLE `applyOptions()` call —
             * which is what invokes merged mixin `beforeCreate` hooks — in
             * `setCurrentInstance(instance)`. See the "pinned Vue internal"
             * note above for what to do if a Vue upgrade breaks this.
             ********************************************************/
            const instance = getCurrentInstance()
            if (!instance) return

            const name = getCurrentInstanceName('theme-props-resolver')

            /*********************************************************
             * defaults
             *
             * @description
             * Per-instance injection (NOT the root `defaultsRef` closed over
             * by `createOrigam`) so a `<OrigamThemeProvider scoped>` ancestor
             * correctly overrides this instance's resolution — same source
             * `useDefaults()` reads.
             *
             * Read BEFORE the early-out, because the DefaultsProvider cascade
             * (see `collectTargetKeys`) is only knowable from here.
             ********************************************************/
            const defaults = inject(ORIGAM_DEFAULTS_KEY, ref<IDefault>({}))

            const presetTable = variantPresets[name]

            const targetKeys = collectTargetKeys(themedKeysUnion, defaults, name, presetKeys[name])
            if (!targetKeys) return

            const rawProps = instance.props as Record<string, unknown>

            for (const key of targetKeys) {
                /*********************************************************
                 * if
                 *
                 * @description
                 * A theme naming a prop the component doesn't declare is a
                 * theme-authoring mistake, not a crash — and MUST NOT touch
                 * `instance.attrs` (that's a different object with its own
                 * fallthrough semantics). Surfaced via `warnUnsupportedProp`
                 * (dev-only, once per (component, prop) — same dedup cache
                 * strategy as `warnLegacyColor` / `warnDeprecatedProp` in
                 * `color.util.ts`).
                 ********************************************************/
                if (!(key in rawProps)) {
                    /*********************************************************
                     * if
                     *
                     * @description
                     * #1227: a `global` key is partial by nature (it applies
                     * where declared) — only a key named for THIS component is
                     * a mistake worth a warning.
                     ********************************************************/
                    if (themedKeysUnion.get(name)?.has(key) || key in (defaults.value?.[name] ?? {})) {
                        warnUnsupportedProp(name, key, `theme names this prop but <${name}> does not declare it`)
                    }
                    continue
                }

                patchThemedPropSlot(instance, defaults, name, key, presetTable)
            }
        }
    })
}

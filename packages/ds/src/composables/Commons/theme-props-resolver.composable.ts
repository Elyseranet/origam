import { type App, type ComponentInternalInstance, getCurrentInstance, inject, ref, type Ref, shallowRef } from 'vue'

import { ORIGAM_DEFAULTS_KEY } from '../../consts/Commons/defaults.const'
import { THEME_VARIANTS_KEY, VARIANT_PROP_KEY } from '../../consts/Commons/variant-preset.const'
import type { IDefault } from '../../interfaces/DefaultsProvider/defaults-provider.interface'
import type { TVariantPresetRegistry, TVariantPresetTable } from '../../types/Commons/variant-preset.type'
import { THEME_RESOLVED_KEYS } from './passedProps.composable'
import { camelize, mergeDeep } from '../../utils/Commons/commons.util'
import { warnUnsupportedProp } from '../../utils/Commons/color.util'
import { getCurrentInstanceName } from '../../utils/Commons/getCurrentInstance.util'

// ────────────────────────────────────────────────────────────────────────────
// Theme props resolver — ADR-005
// ────────────────────────────────────────────────────────────────────────────
//
// ⛔ INVISIBLE MACHINERY — READ THIS BEFORE TOUCHING PROP RESOLUTION ANYWHERE
// IN THE DS. If a component's prop resolves to a value that does not appear
// ANYWHERE in that component's own file (not in `withDefaults()`, not in a
// `useDefaults()` call), THIS is where it came from.
//
// ## The problem this solves (full writeup: ADR-005)
//
// `useDefaults(props)` was the ONLY way for a theme's `components` block to
// reach a component's props, and it was opt-in — 178 of 217 components never
// called it, so a theme's `'origam-xxx': { … }` was a silent no-op for them.
// Worse, the 39 components that DID call it were themselves broken for any
// prop their TEMPLATE reads by its bare name: `useDefaults()` returns a NEW
// object; the compiled template reads `__props.x` (`instance.props`, the
// UNMERGED object), never the value `useDefaults()` computed. See ADR-005
// "Manifestation 2" for the verified `OrigamSelectionControl` repro this
// exact defect caused (a themed `type: 'checkbox'` silently produced
// `<input>` with no `type` attribute at all).
//
// ## The fix — resolve INSIDE `instance.props`, once, for the whole app
//
// `installThemePropsResolver()` is called once by `createOrigam()` and
// installs a GLOBAL `app.mixin({ beforeCreate() {…} })`. A Vue global mixin's
// lifecycle hooks fire for EVERY component instance created within that app —
// no matter how deeply nested, no matter whether it was written directly in
// a parent's template or produced by ANOTHER component's own `v-for`/render
// logic. This is what closes Option A's blind spot (a `<OrigamDefaultsProvider>`
// walking its own rendered vnode tree can only ever see vnodes created in ITS
// render scope — never a vnode a CHILD component renders from its own
// template). A global mixin has no such scope limit.
//
// For each instance, IF a registered theme names one of ITS OWN declared
// props (see "Cost" below for how that set is computed), this hook replaces
// that prop slot on `instance.props` with an accessor (`get`/`set`) that:
//   1. Prefers a value the parent template EXPLICITLY bound this render, read
//      from `instance.vnode.props` and SNAPSHOT at each write (mirrors
//      `usePassedProps()` — an explicitly bound `undefined` does NOT count as
//      "passed", so it correctly falls through to the theme — this is
//      manifestation 1's fix, inherited for free). The snapshot is load-bearing,
//      not an optimisation: see "Why the passed value is a SNAPSHOT" below.
//   2. Falls back to the theme's per-component default, then its `global`
//      default — read from `inject(ORIGAM_DEFAULTS_KEY, …)`, i.e. the
//      CLOSEST provider (root app defaults, OR a `<OrigamThemeProvider
//      scoped>` sub-tree override — this hook does not bypass that scoping).
//   3. Otherwise falls back to whatever Vue itself resolved for this prop
//      with NO theme involved (the component's own `withDefaults()` value,
//      or an explicit value the parent passed). This is a LIVE mirror, not a
//      static snapshot — see "Why the setter matters" below.
//
// The template ALREADY reads `instance.props` (`__props.x`) — that is simply
// how the SFC compiler emits template code. Resolving the value THERE, not
// in a value `useDefaults()` returns and hands back to the script, means
// script and template read the exact same thing BY CONSTRUCTION.
// Manifestation 2 cannot recur — there is no second object to drift from.
//
// ## Why the setter matters — do NOT remove it
//
// `Object.defineProperty` is applied to `instance.props`, which (client-side,
// non-SSR) is a `shallowReactive` Proxy. Vue's OWN prop-resolution machinery
// (`setFullProps` inside `updateProps`, run on every parent re-render) does
// `props[key] = value` to push new/changed explicit values, and — for a prop
// the parent STOPS passing — resolves a fresh default and ALSO assigns it via
// `props[key] = <resolved default>`. Compiled Vue/SFC code runs in strict
// mode (ES modules always do). A property with a getter and NO setter throws
// `TypeError: Cannot set property … which has only a getter` the moment Vue
// performs that assignment — i.e. the FIRST time a parent re-renders past a
// themed component. A getter-only accessor here is not a smaller version of
// this fix, it is a ticking crash.
//
// The setter accepts the write into a private closure variable
// (`fallbackValue`) instead of acting on it directly. Since that variable is
// only ever written by Vue's OWN resolution code, it stays exactly in sync
// with "whatever this prop would hold with no theme involved" — which is
// precisely the case-3 fallback above — with NO extra bookkeeping needed on
// our side, and no need to special-case boolean coercion, `Function`-typed
// props, or the removed-prop reset path: whatever Vue would have put in that
// slot, `fallbackValue` mirrors it.
//
// ## Where this getter's reactivity comes from — all THREE branches
//
// ⛔ An earlier version of this comment claimed "reactivity comes for free".
// That was true of ONE branch out of three, and the other two shipped a bug
// that froze 53 (component, prop) couples across 77 components. Read the
// whole list before touching any of it.
//
// The getter can return from three places. They are NOT reactive for the
// same reason, and two of them are not reactive on their own at all:
//
//   1. the passed-value snapshot, taken from `instance.vnode.props` — a PLAIN
//      OBJECT that Vue never tracks. Reading it subscribes nothing.
//   2. `defaults.value` — the theme. A real `ref`, read DURING the render
//      effect (the compiled render function calls `__props.x` synchronously
//      while that component's `ReactiveEffect` is the active tracking
//      context). THIS is the branch that is reactive by itself: reading a
//      ref's `.value` inside any active effect auto-subscribes that effect.
//   3. `fallbackValue` — what Vue itself resolved. Was a plain closure
//      variable; likewise tracked by nothing.
//
// So a theme SWAP invalidated dependents, but a value arriving from the
// PARENT did not — nor did Vue re-resolving a default when a parent stopped
// passing a prop. The template still showed fresh values, which is what hid
// this for so long: the parent's patch force-re-runs the child's render, so
// a DIRECT `__props.x` read in `render()` always looks correct. Anything
// MEMOISED did not: a `computed()` on the prop stayed stale for the lifetime
// of the instance, and a `watch()` on it NEVER fired once.
//
// ## Why this is a `shallowRef`
//
// Making `fallbackValue` a `shallowRef` and reading it FIRST, unconditionally,
// gives branches 1 and 3 the reactive dependency they lacked. It works because
// Vue's own `setFullProps` writes `props[key] = value` — hitting our setter —
// on every change that matters: a new explicit value from the parent, and the
// re-resolved default when the parent stops passing one. The setter is
// therefore the exact point where reactivity re-attaches, which is one more
// reason not to remove it (see "Why the setter matters" above).
//
// ## Why the passed value is a SNAPSHOT, not a live `vnode.props` read
//
// ⛔ The `shallowRef` alone was NOT enough, and the reason is subtle enough
// that it shipped as a second, separate defect (#52 follow-up): a `computed()`
// on a themed prop was repaired, but a `watch()` on it still never fired once.
//
// An effect reading `props.x` subscribes TWO independent channels:
//   (a) the `shallowReactive` proxy's own per-key dep, registered by its `get`
//       trap — this one is subscribed by EVERY read through `instance.props`,
//       whenever it happens;
//   (b) whatever OUR getter itself touches (`fallbackValue`, `defaults`) —
//       subscribed only by effects whose first read runs AFTER `beforeCreate`
//       patched the slot.
//
// A `computed()` is lazy: its first evaluation happens during `render()`, so it
// gets (b). A `watch(() => props.x, …)` created in `setup()` runs its getter
// EAGERLY, before this hook exists (see "Known limitation" below for why
// `beforeCreate` is after `setup`), so it only ever has (a). Proven by
// intervention: the SAME watcher moved into `onMounted()` fires; in `setup()`
// it does not.
//
// And channel (a) was dead. `MutableReactiveHandler.set` does
// `let oldValue = target[key]` — a read THROUGH our getter — then gates
// `trigger()` on `hasChanged(assignedValue, oldValue)`. Vue's
// `updateComponentPreRender` assigns `instance.vnode = nextVNode` BEFORE
// calling `updateProps`, so a getter reading `instance.vnode.props` LIVE
// already returns the parent's NEW value at compare time. `hasChanged` is
// therefore false and Vue never triggers the key — measured: at the instant
// Vue assigns `'success'`, the getter already returned `'success'`.
//
// Snapshotting the passed value in the SETTER fixes channel (a) at the root:
// the getter still returns the OLD resolution when the trap compares, so
// `hasChanged` is true and Vue triggers the key dep normally. That repairs
// EVERY reader regardless of when it subscribed — which is why this is the
// fix rather than trying to make setup-time watchers subscribe (b).
//
// The snapshot cannot drift: Vue assigns `props[key]` unconditionally for
// every key it resolves — both on the optimized `dynamicProps` path and on the
// full `setFullProps` path, including the "parent stopped passing it" reset.
// A key Vue never assigns is a key whose binding cannot change. As a bonus the
// `vnode.props` scan moved off the read path (every render) onto the write path
// (parent updates only).
//
// ## Why there is still no `computed()` here
//
// Measured, at realistic width (1000 instances × 71 props, 6 themed), 21
// interleaved rounds: the `shallowRef` costs +1 % against the plain closure
// variable (reproduced 4×: +1.6 / +1.2 / +0.5 / +1.4 %), because it does
// per-prop work only on the THEMED subset — 6 props, not 71. That is also
// exactly why ADR-005's +42.6 % does NOT apply to it: that figure measured
// per-prop work across the ENTIRE prop surface. A `computed()` per prop was
// measured at a further −5.2 % vs the getter (both within noise). Do not
// "clean this up" into a computed — it buys nothing the shallowRef doesn't
// already buy, and the ADR rejected that option on measured grounds.
//
// Re-measured after the snapshot change, same harness, 3 interleaved rounds of
// 21: median 107.1 / 103.6 / 105.7 ms against 111.3 / 106.1 / 128.5 ms for the
// live-read version. Equal or slightly better — expected, since the
// `vnode.props` scan moved off the read path (every render of every themed
// instance) onto the write path (parent updates only).
//
// ## Cost — scoped to what a theme OR AN ANCESTOR PROVIDER actually names
//
// `themedPropKeysUnion()` (defined BELOW in this file; called from `origam.ts`
// next to `activeDefaultsFor`, which is the one that lives there) walks
// every REGISTERED theme at install time (not just the one active at mount —
// see the note on that in `origam.ts`) and returns the UNION of
// (componentName → Set<propKey>) any theme names, PLUS a `global` set.
//
// That union is ONE of the two key sources; the other is the injected defaults
// map itself, which `provideDefaults` fills at runtime (see "Two key sources"
// in the hook body for why both must be honoured). A component instance whose
// kebab name is named by neither returns immediately from `beforeCreate`
// having done two Map lookups and two property lookups — no work scales with
// the size of the 217-component catalogue, only with what themes and ancestor
// providers actually name.
//
// MEASURED cost of adding the provider source, same harness shape as below
// (1000 instances × 71 declared props, 6 themed, mount + 2 updates), A/B rounds
// interleaved, 21 rounds, 4 independent repetitions:
//
//   - a plain app with NO provider anywhere — the path that gains nothing and
//     pays only the extra `inject()` + two lookups: +4.4 / +1.6 / +1.2 / +1.1 %
//   - every instance under a provider naming 12 keys (the shape
//     `OrigamSelectionControlGroup` produces) — the path this REPAIRS:
//     +9.7 / +9.3 / +7.3 / +11.3 %
//
// Both sit far below the +42.6 % that ADR-005 rejected for a per-prop pass over
// the ENTIRE prop surface — which this is not, for the same reason the themed
// subset isn't: only the handful of keys someone actually names get patched.
//
// ## Known gap — a setup-created `watch()` vs a pure THEME SWAP
//
// The snapshot above repairs the proxy key dep, which is what a setup-created
// `watch()` holds — so such a watcher now fires for any value arriving from the
// PARENT. It still does NOT fire for a pure theme swap with no parent update,
// because a theme swap performs no `props[key] = …` write, and there is no
// public API to trigger a reactive object's per-key dep from outside. Effects
// whose first read happens AFTER `beforeCreate` (every `computed()`, every
// render function, any `watch` created in `onMounted`) are unaffected: they hold
// the getter's own `defaults` dep.
//
// Left open deliberately, on measured grounds: both theme objects this DS ships
// (light and dark) carry BYTE-IDENTICAL `components` blocks, so no shipped theme
// can change a prop value on a swap. The gap can only bite a consumer that
// registers several BRAND themes whose `components` blocks differ, and it
// reaches exactly TWO call sites in the whole catalogue — `OrigamMasonry.gap`
// (`watch(() => props.gap, …)`) and `OrigamTextareaField.density`. Both recover
// on their next natural trigger (a resize, the next model change).
//
// The candidate fix was built and verified: one per-instance
// `watch(defaults, …)` that force-triggers each patched key by assigning a
// fresh `Symbol` sentinel through the proxy (guarded by an `internalWrite` flag
// so the setter ignores it), which makes `hasChanged` unconditionally true. It
// closes the gap at no measurable time cost (median mount+2-update cost over
// 21 rounds × 1000 instances: 102.7–124.9 ms, indistinguishable from the
// 103.6–107.1 ms of the shipped version). It was NOT shipped because it adds a
// SECOND undocumented-Vue-internals dependency to a file that already carries
// the upgrade warning below. Pinned by an `it.fails` test so it cannot go
// dormant.
//
// ### Why the gap is NOT closed by "installing the accessor before `setup()`"
//
// That is the obvious idea, and it would close the gap for free: a `watch()`
// created in `setup()` would run its eager getter THROUGH our accessor, touch
// the `defaults` ref, and subscribe channel (b) — no sentinel, no second
// internals dependency. It was investigated against Vue 3.5.39 and the answer
// is that NO SUCH HOOK EXISTS. Do not re-run this investigation.
//
// A plugin's entire reach over an app is `App` + `AppContext`: `use`, `mixin`,
// `component`, `directive`, `mount`, `unmount`, `onUnmount`, `provide`,
// `runWithContext`, and the 10 fields of `AppConfig` (`isNativeTag`,
// `performance`, `optionMergeStrategies`, `globalProperties`, `errorHandler`,
// `warnHandler`, `compilerOptions`, `isCustomElement`, `warnRecursiveComputed`,
// `throwUnhandledErrorInProduction`, `idPrefix`). None of them is a
// per-instance callback. The only per-instance callbacks a plugin can install
// app-wide are options-API lifecycle hooks via `app.mixin`, and MEASURED order
// for one instance is:
//
//     mixin `props` getter → setup() → beforeCreate → created
//                          → onBeforeMount → onVnodeBeforeMount → render
//
// Every candidate, and why each fails:
//
//   - `app.mixin({ beforeCreate })` — invoked from `applyOptions`, which
//     `finishComponentSetup` calls strictly AFTER `setupStatefulComponent`
//     has run `setup()`. This is the current hook; it cannot be moved earlier.
//   - `onVnodeBeforeMount` (and every other vnode hook) — for a COMPONENT
//     vnode it fires inside `componentUpdateFn`, i.e. after `setupComponent`.
//     Measured to land after `onBeforeMount`. It is also unreachable: it lives
//     in the PARENT's `vnode.props`, which a plugin does not author.
//   - `app.mixin({ props })` — global mixin props ARE merged early, by
//     `normalizePropsOptions` inside `createComponentInstance` (before
//     `setup()`). But the result is cached in `appContext.propsCache` PER
//     COMPONENT TYPE: measured 2 getter calls for 3 instances. There is no
//     per-instance callback here, and a component's own `props` overwrite the
//     mixin's (`extend(normalized, props)` runs mixins first), so this cannot
//     override a declared prop's default either.
//   - a mixin prop whose `default` is a FACTORY — the one route that genuinely
//     runs per instance before `setup()` (`resolvePropValue`, called from
//     `initProps`). It still fails, on four counts, all measured: inside the
//     factory `getCurrentInstance()` returns the PARENT instance, not this one;
//     `inject()` therefore resolves against the wrong provides chain and
//     returns the default (so `ORIGAM_DEFAULTS_KEY` is unreachable and
//     `<OrigamThemeProvider scoped>` would break); the component name is not
//     derivable; and the raw props object is still EMPTY at that moment, so the
//     `if (!(key in rawProps)) continue` guard that stops a theme rewiring
//     fallthrough attrs becomes impossible. It would also add a phantom prop to
//     all 217 components plus a factory call per instance per mount.
//   - `app.config.optionMergeStrategies` — only consulted by
//     `resolveMergedOptions`, whose only callers are `applyOptions`, the
//     `$options` getter, and template resolution. All after `setup()`. And
//     `setupStatefulComponent` reads `setup` off the RAW component, never off
//     merged options, so a merged `setup` would never be invoked (`setup` is
//     not in `internalOptionMergeStrats` either — mixins cannot supply one).
//   - `app.directive` — global directives only apply where a template writes
//     `v-xxx`, and their hooks run against the rendered element anyway.
//
// The one remaining route is NOT a Vue hook: `createOrigam` both registers and
// exports the component objects, so it could WRAP `Component.setup` at install
// time to install the accessor first. Rejected on coverage, not on taste — a
// theme's `global` block applies to EVERY component, including a consumer's
// own, and a theme may name any kebab component name. This hook matches on
// `getCurrentInstanceName()`, not on origam registration, and every spec in
// `theme-props-resolver.spec.ts` exercises it against consumer stand-ins
// (`FakeCard`, `SwapCard`) that are never passed to `app.component`. Wrapping
// origam's own registry would cover the 217 and silently lose everyone else,
// so it would have to run ALONGSIDE the mixin — two mechanisms instead of one,
// plus mutation of shared module singletons (multi-app, HMR, import order).
// Strictly more fragile than the sentinel it was meant to avoid.
//
// Conclusion: closing the gap requires the sentinel described above, or
// nothing. It is a real trade-off, not an oversight.
//
// ## Known limitation — a prop read ONCE, synchronously, inside `setup()`
//
// `beforeCreate` (where this hook installs the getter/setter) fires AFTER
// `setup()` has already returned — Vue's own sequencing, not a choice made
// here (`finishComponentSetup` → `applyOptions` → `beforeCreate` only runs
// once `setupStatefulComponent` has already called `setup()` and captured
// its return value). A component that reads `props.x` synchronously at the
// TOP LEVEL of `setup()` — not inside a `computed()`, `watchEffect()`, or the
// render function itself — captures whatever Vue resolved BEFORE this hook
// patched the slot (i.e. the theme is not yet visible at that exact read).
// This is a narrow case: reading a prop once to seed a local non-reactive
// variable, which is unusual and arguably already a smell independent of
// theming. `useDefaults()` does NOT have this gap (its computed's getter
// runs on `.value` access at any time, since the defaults ref is already
// injected by the time `setup()` runs) — worth knowing if you're deciding
// whether to keep a `useDefaults()` call for a specific component instead of
// relying solely on this hook. Not audited across the 178 previously
// uncovered components; flagged here rather than guessed away.
//
// ## Pinned Vue internal — READ BEFORE UPGRADING VUE
//
// Mutating `instance.props` via `Object.defineProperty` is not a documented
// public Vue API. It is verified correct against Vue 3.5.39 (client,
// `shallowReactive` proxy semantics, and SSR where `instance.props` is the
// raw object). If a Vue upgrade changes any of:
//   - `instance.props` no longer being a plain object / Proxy you can
//     `Object.defineProperty` on (e.g. becomes a `Map`, or is frozen),
//   - `updateProps` no longer writing explicit/reset values via a plain
//     `props[key] = value` assignment,
//   - `beforeCreate` no longer firing with an active `currentInstance` (i.e.
//     `getCurrentInstance()` / `inject()` stop working inside this hook),
// this file's own tests (`theme-props-resolver.spec.ts`) MUST start failing
// LOUDLY (thrown errors or wrong resolved values) rather than silently
// no-op. If you see them fail after a Vue bump: do NOT silence them — that
// is the fourth silent failure on this exact trajectory (see ADR-005's
// "manifestation" history). Re-verify the mechanism against the new Vue
// internals, or fall back to ADR-005's documented alternative (Option C:
// `useDefaults()` on every component, opt-in, visible-but-verbose) until a
// new mechanism is designed.
//
// ## The `provideDefaults` cascade — same defect, same repair
//
// `useDefaults()`'s "the template never sees it" defect is NOT specific to
// themes. A group component that forwards props to its slotted children
// (`OrigamSelectionControlGroup`, `OrigamBottomNav`, `OrigamList`,
// `OrigamBreadcrumb`, …) writes them into the SAME defaults map through
// `provideDefaults`, and the child picks them up with the SAME
// `useDefaults(_props)` call — so a forwarded prop the child reads bare in its
// template was lost in exactly the same way, for exactly the same reason.
//
// It looked like a different bug only because of the gate: a forwarded key that
// a theme HAPPENED to also name was intercepted and arrived, while its
// neighbours silently did not. `<origam-selection-control-group type="checkbox"
// disabled name="x">` rendered children with no `type` attribute at all, not
// actually disabled (painted `--disabled`, `aria-disabled="false"`, still
// editable) and with no `name` (so radios were not mutually exclusive) — while
// `density`, themed for `origam-selection-control`, came through fine.
//
// Honouring both key sources removes the split. The repair is generic — the
// getter reads whatever the injected map holds, so it covers every forwarded
// key without enumerating them.
//
// Scale, as of this writing: 13 components ship a `slotDefaults` map through
// `<origam-defaults-provider>` (Tabs→tab, TabPanels→tab-panel,
// ExpansionPanels→expansion-panel, RadioGroup→radio, ChipGroup→chip,
// SelectionControlGroup→selection-control, List→list-item,
// ListGroup→list-item, ItemGroup→item, Breadcrumb→breadcrumb-item,
// BottomNav→btn, BtnGroup→btn, AvatarGroup→avatar), plus ConfirmWrapper which
// builds its child defaults dynamically. Several forward a dozen keys apiece
// (`OrigamSelectionControlGroup` forwards 12). Re-derive this list with
//     grep -rln "origam-defaults-provider" packages/ds/src/components
// rather than trusting the count above — it is a snapshot, not an invariant.
// Do NOT grep for the map literal itself: the maps are named per component
// (`slotDefaults`, `radioDefaults`, …) and their keys are wrapped
// (`'origam-radio': omitUndefined({ … })`), so a pattern anchored on
// `'origam-x': {` silently misses every one of them.
//
// ## What this does NOT change
//
// - The 39 existing `useDefaults()` callers keep working unmodified — they
//   read the same injected defaults map, just via their own explicit call
//   inside `setup()` (which always runs BEFORE this hook's `beforeCreate`).
//   The two mechanisms never read from or depend on each other: `useDefaults()`'s
//   own `usePassedProps()` check reads `instance.vnode.props` directly, the
//   same source this hook snapshots — so both independently arrive at
//   the same answer without either needing to know the other exists.
// - A key a theme names that the target component does NOT declare as a prop
//   is skipped — not written to `instance.attrs`, not a crash — so a theme
//   cannot accidentally rewire fallthrough attributes. Since #515 this is no
//   longer SILENT in dev builds: `warnUnsupportedProp` logs it once per
//   (component, prop) via `console.warn`, gated on `import.meta.env?.DEV`
//   and a no-op in production. See the guard at `if (!(key in rawProps))`
//   below.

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
    themeVariants: Array<TVariantPresetRegistry>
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
 * (manifestation 1's fix; mirrors `usePassedProps()`).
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

/*********************************************************
 * collectTargetKeys
 *
 * @description
 * Two key sources, ONE mechanism.
 *
 * `themedKeysUnion` is static: the keys any REGISTERED THEME names,
 * computed once at install time. It cannot see the OTHER writer of
 * the very same defaults map — `provideDefaults`, which a group
 * component fills at runtime from its own props (e.g.
 * `OrigamSelectionControlGroup` → `{'origam-selection-control':
 * {type, disabled, name, …}}`).
 *
 * @description
 * Both write the same map and the getter below already reads both
 * indistinguishably — so a cascaded prop reached the template only
 * when a theme HAPPENED to name the same key. Verified consequence
 * before this widening: `<origam-selection-control-group
 * type="checkbox">` rendered `<input>` with NO `type` attribute at
 * all, `disabled` painted the child without disabling it, and `name`
 * never reached the radios that need it to be mutually exclusive —
 * while `density`, which the origam theme happens to name for
 * `origam-selection-control`, arrived fine. That split is an
 * artefact of the gate, not a designed behaviour.
 *
 * @description
 * Reading the provider's key set here costs one property lookup on
 * a plain object per instance. It is NOT a walk of the component's
 * prop surface: only the handful of keys an ancestor actually
 * names are patched — see "Cost" above, the same argument applies.
 *
 * @description
 * Returns `null` for the per-instance early-out: an instance that neither
 * a theme nor an ancestor provider names is out after a Map lookup and one
 * property lookup. Extracted from the hook body (Sonar #771: cognitive
 * complexity 16 > 15) — same reads, same order, same early-out condition.
 *
 * @description
 * ⛔ TROISIEME SOURCE DEPUIS ADR-005 D1 : la table de presets de variant.
 * Elle DOIT elargir l'early-out, et c'est le seul point ou l'ADR etait
 * muette. `createOrigam()` n'enregistre que les themes qu'on lui passe,
 * donc sans theme `themedKeysUnion` est vide et `defaults.value` vaut
 * `{}` : les quatre conditions ci-dessous etaient fausses, la fonction
 * rendait `null`, et AUCUN slot n'etait patche. Or D1 exige que le DS
 * livre un `outlined` fonctionnel SANS theme installe. Un composant
 * portant une table de presets ne doit donc jamais atteindre cet
 * early-out — sinon le preset est un no-op parfaitement silencieux.
 * Non-regression : `variant-preset-resolver.spec.ts`, « sans aucun
 * theme ».
 ********************************************************/
/*********************************************************
 * addSetKeys / addObjectKeys / addPresetKeys
 *
 * @description
 * Trois verses de l'union des cles, extraits de `collectTargetKeys` pour sa
 * complexite cognitive. Le gate SonarQube du depot est BLOQUANT sur
 * « securite ou criticite », et l'ajout du rang preset avait porte cette
 * fonction a 18, au-dessus des 15 autorises — la double boucle imbriquee
 * des presets coutant le plus cher, une imbrication comptant double.
 *
 * @description
 * ⛔ Piege a eviter pour qui relira ce fichier : la premiere tentative a
 * refactore le GETTER de `patchThemedPropSlot`, parce que c'est la que le
 * rang preset avait ete ajoute. Le rapport pointait la ligne 581, soit
 * `collectTargetKeys`. Les deux avaient grossi ; une seule etait signalee.
 * Lire le NUMERO DE LIGNE du rapport, pas l'endroit ou l'on croit avoir
 * ecrit le code.
 ********************************************************/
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

    /*********************************************************
     * presetTable
     *
     * @description
     * ⛔ L'UNION PORTE SUR TOUS LES VARIANTS, jamais sur le seul variant
     * actif — exactement l'argument de `themedPropKeysUnion` pour les
     * themes enregistres. Le slot doit deja etre patche AVANT un
     * basculement a l'execution : `beforeCreate` ne se rejoue pas, donc
     * une cle que seule la valeur d'arrivee nomme ne serait jamais
     * interceptee et le prop resterait fige sur sa valeur de depart.
     * Non-regression : `variant-preset-resolver.spec.ts`, « basculement ».
     ********************************************************/
    addPresetKeys(presetTable, targetKeys)

    return targetKeys
}

/*********************************************************
 * readVariantPreset
 *
 * @description
 * Rend la valeur que le preset du variant ACTIF donne a `key`, ou
 * `undefined` s'il n'en donne aucune. Extrait du getter de
 * `patchThemedPropSlot` pour la complexite cognitive : le gate SonarQube
 * du depot est bloquant sur « securite ou criticite », et l'ajout du rang
 * preset avait porte ce getter de 15 a 18, au-dessus du seuil.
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
    if ((!themeTable && !presetTable) || key === VARIANT_PROP_KEY) return undefined

    const activeVariant = rawProps[VARIANT_PROP_KEY]

    if (typeof activeVariant !== 'string') return undefined

    return themeTable?.[activeVariant]?.[key] ?? presetTable?.[activeVariant]?.[key]
}

/*********************************************************
 * patchThemedPropSlot
 *
 * @description
 * Installs the accessor for ONE key on `instance.props`. Extracted from the
 * hook body (Sonar #771) — the getter and the setter stay in the SAME
 * closure, which is load-bearing: they share `wasPassed` (a `let` the setter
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
     * "not passed" (a present-but-`undefined` binding included —
     * manifestation 1's fix). Refreshed by the setter, i.e. at the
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
            const fromPreset = readVariantPreset(themeVariants?.[name], presetTable, rawProps, key)

            if (fromPreset !== undefined) return fromPreset

            return fallback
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
 * It used to early-out on an empty union, on the grounds that a theme naming
 * nothing means nothing to intercept. That stopped being true once this hook
 * also resolves the `provideDefaults` cascade (see "Two key sources" in the
 * hook body): a `<origam-defaults-provider>` — or any group component that
 * forwards props to its children — populates the very same defaults map at
 * RUNTIME, long after install time. There is no install-time way to know
 * whether one will ever mount, so the union being empty no longer implies
 * there is nothing to do.
 *
 * @description
 * `variantPresets` holds the VALUES the DS ships. `presetKeys` only widens the
 * KEYS to intercept with those of every installed theme: the values of
 * `theme.variants` are read from the active defaults, or one brand's variants
 * would paint all the others (#1017).
 *
 * @description
 * The per-instance early-out inside the hook is unchanged in spirit and still
 * carries the cost argument: an instance that neither a theme nor an ancestor
 * provider names returns after a Map lookup and one property lookup.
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
             * (see "Two key sources" below) is only knowable from here.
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
                 * `color.util.ts`, reused rather than duplicated) — this is
                 * the #496 case: a test theme named `activeBgColor` on
                 * `Radio`, which does not declare that prop, and the mismatch
                 * went unnoticed because it was silent.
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

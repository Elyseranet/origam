import type { ComponentInternalInstance, ComputedRef, MaybeRefOrGetter } from 'vue'
import { computed, getCurrentInstance, inject, onMounted, readonly, shallowRef, toValue, watch } from 'vue'
import { DEFAULT_DOCUMENT } from '../../consts/Commons/commons.const'
import { ORIGAM_SSR_STYLES_KEY, SHARED_STYLE_TAG_ID, SSR_STYLE_TAG_PREFIX } from '../../consts/Commons/ssr-style.const'
import { noop, tryOnScopeDispose } from '../../utils/Commons/commons.util'
import { escapeCssIdent } from '../../utils/Commons/dom.util'
import { getCurrentInstanceName, getUid } from '../../utils/Commons/getCurrentInstance.util'
import { acquireSharedStyleRule, releaseSharedServerRule } from '../../utils/Commons/shared-style-sheet.util'
import { toSafeCssDeclaration, toSafeCssDeclarations } from '../../utils/Commons/style.util'

/**
 * Flatten a Vue style bag (`StyleValue`) into a list of `prop: value`
 * declaration strings.
 *
 * Recursive, because `StyleValue` is recursive: an array may hold objects,
 * strings and further arrays at any depth. The previous single-level
 * `.map().flat()` left an object nested one array deep unexpanded, and it
 * reached the sheet as the literal `[object Object]`.
 *
 * Booleans and numbers are DROPPED, and that is the point: `StyleValue`
 * includes `false`, so `defineProps<{ style?: … | StyleValue }>` compiles to
 * a runtime prop type that contains `Boolean` — and Vue resolves an unpassed
 * prop whose declared type includes boolean to the concrete value `false`,
 * never `undefined`. Every component exposing the shared `style` prop
 * therefore fed a bare `false` into its own rule (`#id {false}`), which is
 * not a declaration: browsers discard it by error recovery and jsdom
 * discards the whole sheet with "Could not parse CSS stylesheet". Same
 * reasoning for numbers — a bare `0` is not a declaration either.
 */
/*********************************************************
 * toKebabCase
 *
 * @description
 * Vue's `StyleValue` objects carry JS-side camelCase keys (`zIndex`,
 * `backgroundColor`) because that's what `element.style[key] = …` and
 * `:style="…"` bindings accept — the DOM normalises camelCase to the real
 * CSS property for you.
 *
 * @description
 * `toDeclarations` below serialises the SAME bag into literal CSS text
 * instead, which the DOM never sees and never normalises: `zIndex: 2000` is
 * not a CSS declaration, `z-index: 2000` is. A custom property
 * (`--origam-…`) is left untouched — its name is case-sensitive and is
 * never camelCase to begin with. Confirmed as a real, shipping bug while
 * investigating issue #536 (`useStack()`'s `stackStyles` feeds `{ zIndex }`
 * straight into `useStyle()`).
 ********************************************************/
function toKebabCase (key: string): string {
    return key.startsWith('--') ? key : key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
}

/*********************************************************
 * toDeclarations
 *
 * @description
 * Flattens a style binding (string, object, or any nesting of arrays) into the
 * list of its literal CSS declarations.
 ********************************************************/
export function toDeclarations (value: unknown): string[] {
    if (value == null || typeof value === 'boolean' || typeof value === 'number') return []

    if (typeof value === 'string') return toSafeCssDeclarations(value)

    if (Array.isArray(value)) return value.flatMap(toDeclarations)

    if (typeof value === 'object') {
        const bag = value as Record<string, unknown>

        return Object.keys(bag)
            .filter((key) => typeof bag[key] !== 'undefined')
            .map((key) => toSafeCssDeclaration(toKebabCase(key), String(bag[key])))
            .filter((declaration): declaration is string => declaration !== null)
    }

    return []
}

/**
 * Build a per-instance stylesheet out of a computed style bag and inject it
 * in `<head>`, scoped to the root element's id.
 *
 * `uniq` is the id the CALLER wants that root element to carry. Passing
 * `() => props.id` is what makes a consumer-supplied `id` win over the
 * generated one: the returned `id` is what the component binds to its root,
 * and the generated rule targets that same id — so honouring the consumer's
 * `id` never orphans the rule. Reactive (ref / getter) so that an `id` that
 * appears on a later render is picked up.
 *
 * When the caller passes nothing (or an empty value) the generated
 * `<name>-<uid>` id is used, exactly as before.
 */

const styleSlots = new WeakMap<ComponentInternalInstance, number>()

function nextStyleSlot (): number {
    const vm = getCurrentInstance()
    if (!vm) return 0

    const slot = styleSlots.get(vm) ?? 0

    styleSlots.set(vm, slot + 1)

    return slot
}

/*********************************************************
 * useStyle
 *
 * @description
 * Serialises a reactive style object into a `#id { … }` rule, written into the one sheet shared by the
 * document. A rule with no declaration is not written.
 *
 * @remarks
 * Serialises a reactive style bag into a scoped `#id { … }` rule and writes
 * it into the document's ONE shared sheet (`shared-style-sheet.util.ts`,
 * #1904), never into a `<style>` of its own: the tag count no longer grows
 * with the number of instances. A rule with no declaration is not written.
 ********************************************************/
export function useStyle (
    styles: ComputedRef,
    uniq: MaybeRefOrGetter<string | undefined> = undefined,
    name = getCurrentInstanceName()
) {
    // Resolved ONCE, in setup. `getUid()` is memoised per instance so the
    // value was already stable, but it throws without an active instance —
    // and a reactive `uniq` means this computed can now re-evaluate outside
    // a render, where `getCurrentInstance()` is null.
    const fallbackId = `${name}-${getUid()}`

    // The emptiness test is written out rather than folded into `||`: an empty
    // string must fall back too — it would otherwise produce the invalid
    // selector `# { … }` — and `??` alone would let it through. Spelling the
    // condition out says which values are rejected instead of leaving it to the
    // reader to recall what `||` treats as falsy.
    const id = computed(() => {
        const requested = toValue(uniq)

        return typeof requested === 'string' && requested.length > 0 ? requested : fallbackId
    })

    const declarations = computed(() => toDeclarations(styles.value))

    const customCss = computed(() => `#${escapeCssIdent(id.value)} {${declarations.value.join(';')}}`)

    const injectedCss = computed(() => declarations.value.length > 0 ? customCss.value : '')

    /*********************************************************
     * SSR — one <style id> per useStyle() call on the server (#1092)
     *
     * @description
     * The tag id is derived from the instance's `useId()` value, the same on
     * the server and at hydration, plus the call index (an instance may call
     * `useStyle` several times; setup runs the same calls in the same order
     * on both sides).
     *
     * @description
     * `onMounted` never runs on the server, so the rule is handed to the
     * per-app collector `createOrigam()` provides there (`null` on the
     * client) as a GETTER, read when the host collects the rules. An empty
     * rule yields `''`, which the collector skips.
     *
     * @description
     * On the client the rule moves into the shared sheet (#1904) and the
     * server's copy of it is neutralised in the same task: no frame without it.
     * Every server tag is adopted (one per app), the instance's server rule is released
     * whatever the client wrote for it, and the per-id tag of a host using
     * `getSsrStyles` is still removed.
     * `injectedCss` is what reaches a sheet — nothing for a rule without
     * declarations. On a change the new rule is taken BEFORE the old one is
     * given back, so a text both hold is never deleted and re-inserted.
     ********************************************************/
    const tagId = `${SSR_STYLE_TAG_PREFIX}${fallbackId}-${nextStyleSlot()}`

    inject(ORIGAM_SSR_STYLES_KEY, null)?.add(tagId, () => injectedCss.value)

    const isLoaded = shallowRef(false)
    let release = noop
    let stop = noop

    const load = () => {
        const doc = DEFAULT_DOCUMENT

        if (!doc || isLoaded.value) return

        stop = watch(injectedCss, (value) => {
            const previous = release

            release = value ? acquireSharedStyleRule(doc, value) : noop
            previous()
        }, {immediate: true})

        releaseSharedServerRule(doc, `#${escapeCssIdent(id.value)}`)

        const serverTag = doc.getElementById(tagId)

        if (serverTag?.tagName === 'STYLE') serverTag.remove()

        isLoaded.value = true
    }

    const unload = () => {
        if (!isLoaded.value) return

        stop()
        release()
        release = noop
        isLoaded.value = false
    }

    onMounted(load)
    tryOnScopeDispose(unload)

    return {
        id,
        styleTagId: SHARED_STYLE_TAG_ID,
        css: customCss,
        load,
        unload,
        isLoaded: readonly(isLoaded)
    }
}

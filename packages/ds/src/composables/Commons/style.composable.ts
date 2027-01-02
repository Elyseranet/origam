import type { ComponentInternalInstance, ComputedRef, MaybeRefOrGetter } from 'vue'
import { computed, getCurrentInstance, inject, onMounted, readonly, shallowRef, toValue, watch } from 'vue'
import { DEFAULT_DOCUMENT } from '../../consts/Commons/commons.const'
import { ORIGAM_SSR_STYLES_KEY, SHARED_STYLE_TAG_ID, SSR_STYLE_TAG_PREFIX } from '../../consts/Commons/ssr-style.const'
import { noop, tryOnScopeDispose } from '../../utils/Commons/commons.util'
import { escapeCssIdent } from '../../utils/Commons/dom.util'
import { getCurrentInstanceName, getUid } from '../../utils/Commons/getCurrentInstance.util'
import { acquireSharedStyleRule, releaseSharedServerRule } from '../../utils/Commons/shared-style-sheet.util'
import { toSafeCssDeclaration, toSafeCssDeclarations } from '../../utils/Commons/style.util'

/*********************************************************
 * Booleans and numbers are dropped
 *
 * @description
 * ⛔ `StyleValue` includes `false`, so the runtime type of a `style` prop
 * contains `Boolean` and Vue resolves the prop to `false` when it is not
 * passed, never to `undefined`. Written into the rule, `#id {false}` is not a
 * declaration, and jsdom then rejects the whole sheet. A bare `0` is no
 * declaration either.
 ********************************************************/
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
    /*********************************************************
     * Generated id
     *
     * @description
     * ⛔ Resolved once, in setup. `getUid()` throws without an active instance,
     * and with a reactive `uniq` the computed below can run again outside a
     * render.
     ********************************************************/
    const fallbackId = `${name}-${getUid()}`

    /*********************************************************
     * Id of the rule
     *
     * @description
     * The id asked by the caller (usually `() => props.id`) wins over the
     * generated one. The component binds this same id to its root, so the rule
     * always finds its element.
     *
     * @description
     * ⛔ An empty string must fall back too: it would give the invalid selector
     * `# { … }`, and `??` would let it through.
     ********************************************************/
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

import { NATIVE_ELEMENT_PREFIX, NATIVE_ELEMENTS, NATIVE_VOID_ELEMENTS, TEST_COMPONENT_PREFIX } from '../../consts/Commons/bench.const'

/*********************************************************
 * Bench scene names (#1727, lot L0) — pure helpers
 ********************************************************/

/** `div` for `html:div`; `undefined` when the name is not an allowlisted native element. */
export function nativeTagOf (name: string): string | undefined {
    if (!name.startsWith(NATIVE_ELEMENT_PREFIX)) return undefined

    const tag = name.slice(NATIVE_ELEMENT_PREFIX.length)

    return NATIVE_ELEMENTS.includes(tag) ? tag : undefined
}

export const isVoidElement = (tag: string): boolean => NATIVE_VOID_ELEMENTS.includes(tag)

/** `Name` for `test:Name`, `undefined` for any other name. */
export function testComponentOf (name: string): string | undefined {
    return name.startsWith(TEST_COMPONENT_PREFIX) ? name.slice(TEST_COMPONENT_PREFIX.length) : undefined
}

/** Whether `name` is a bench-only name that resolves (allowlisted native tag, or a registered test component). */
export function isBenchName (name: string, fixtureNames: readonly string[]): boolean {
    if (nativeTagOf(name)) return true

    const fixture = testComponentOf(name)

    return fixture !== undefined && fixtureNames.includes(fixture)
}

/**
 * The attributes a native instance may carry. Event handlers (`on*`) are dropped:
 * a scene is data, and a string reaching `onclick` is code. `innerHTML`-style
 * keys never reach the element either — text goes through the slot.
 */
export function nativeAttrs (props: Record<string, unknown>): Record<string, unknown> {
    return Object.fromEntries(Object.entries(props).filter(([key]) => !/^on/i.test(key) && !/^(innerHTML|outerHTML|srcdoc|textContent|innerText)$/i.test(key)))
}

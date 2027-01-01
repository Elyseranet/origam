/*********************************************************
 * Why escape an id
 *
 * @description
 * ⛔ `useStyle()` writes the `id` of the consumer into a `<style>` element:
 * unescaped, it could add rules to the document. Escaping also makes ids with
 * a leading digit, a dot or a colon match their element.
 *
 * @description
 * The fallback serves jsdom and SSR, which have no `CSS.escape`. ⛔ Unit tests
 * only run the fallback: compare it with the native one in a browser after any
 * change.
 *
 * @description
 * An id that contains a NULL never matches, as with the native function.
 ********************************************************/
function isDigit (code: number): boolean {
    return code >= 0x0030 && code <= 0x0039
}

/*********************************************************
 * isIdentSafe
 *
 * @description
 * Alphanumerics, `-`, `_` and every non-ASCII character pass unescaped.
 ********************************************************/
function isIdentSafe (code: number): boolean {
    return (
        code >= 0x0080 ||
        code === 0x002D ||
        code === 0x005F ||
        isDigit(code) ||
        (code >= 0x0041 && code <= 0x005A) ||
        (code >= 0x0061 && code <= 0x007A)
    )
}

/*********************************************************
 * needsHexEscape
 *
 * @description
 * Control characters, and a digit that would start the ident, alone or after a
 * leading `-`.
 ********************************************************/
function needsHexEscape (code: number, index: number, value: string): boolean {
    if (code <= 0x001F || code === 0x007F) return true
    if (!isDigit(code)) return false

    return index === 0 || (index === 1 && value.charCodeAt(0) === 0x002D)
}

function isLoneHyphen (code: number, index: number, value: string): boolean {
    return index === 0 && code === 0x002D && value.length === 1
}

function escapeIdentChar (value: string, index: number): string {
    const code = value.charCodeAt(index)

    if (code === 0x0000) return '�'
    if (needsHexEscape(code, index, value)) return `\\${code.toString(16)} `
    if (isLoneHyphen(code, index, value)) return `\\${value[index]}`
    if (isIdentSafe(code)) return value[index]

    return `\\${value[index]}`
}

/*********************************************************
 * escapeCssIdent
 *
 * @description
 * Escapes a string for use as a CSS identifier, with or without
 * `CSS.escape`.
 *
 * @param value Raw identifier.
 * @returns The escaped identifier.
 ********************************************************/
export function escapeCssIdent (value: string): string {
    const css = (globalThis as { CSS?: { escape?: (v: string) => string } }).CSS

    /* istanbul ignore next — browser path, jsdom has no CSS global */
    if (typeof css?.escape === 'function') return css.escape(value)

    let out = ''

    for (let i = 0; i < value.length; i++) {
        out += escapeIdentChar(value, i)
    }

    return out
}

/**
 * Returns:
 *  - 'null' if the node is not attached to the DOM
 *  - the root node (HTMLDocument | ShadowRoot) otherwise
 */
export function attachedRoot (node: Node): null | Document | ShadowRoot {
    /* istanbul ignore next */
    if (typeof node.getRootNode !== 'function') {
        while (node.parentNode) node = node.parentNode

        if (node !== document) return null

        return document
    }

    const root = node.getRootNode()

    if (root !== document && root.getRootNode({composed: true}) !== document) return null

    return root as Document | ShadowRoot
}

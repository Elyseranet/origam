/*********************************************************
 * Names of the CSS variables
 *
 * @description
 * ⛔ Runtime twin of `scripts/token-name.mjs`, which the published package does
 * not ship. Both must stay identical; `token-name.util.spec.ts` checks it.
 *
 * @description
 * `---` precedes the property, `--` a state, `__` a BEM child:
 * ['btn', 'background-color']                → --origam-btn---background-color
 * ['btn', 'primary', 'background-color']     → --origam-btn--primary---background-color
 * ['card', 'overlay', 'hover', 'opacity']    → --origam-card__overlay--hover---opacity
 * ['color', 'black']                         → --origam-color---black
 * ['color', 'action', 'primary', 'bg']       → --origam-color__action--primary---bg
 *
 * @description
 * `$child` and `$state` say explicitly that the next segment is a child or a
 * state (#435), and can be nested. ⛔ As soon as a path has one marker, nothing
 * is guessed on the whole path: every state must then be marked, or it ends up
 * in the property name.
 ********************************************************/

/**
 * Component-level intent / state / modifier segments. A path segment matching
 * one of these (in a component context) is emitted with the `--` modifier
 * separator rather than treated as a BEM child or property.
 */
export const TOKEN_INTENT_STATES: ReadonlySet<string> = new Set([
    'primary', 'secondary', 'ghost',
    'success', 'warning', 'danger', 'info', 'error',
    'selected', 'outlined', 'elevated', 'filter',
    'hover', 'active', 'disabled', 'focus'
])

/**
 * A BEM child key is a single bare word (letters only, no separators / digits).
 * Property keys typically contain hyphens (`background-color`) so they fail
 * this test and are emitted as properties rather than children.
 *
 * This heuristic is UNDECIDABLE on hyphenated keys: `header-cell` (a child),
 * `background-color` (a property) and `variant-solo` (a state) are lexically
 * identical, so it classifies all three as properties and flattens the two it
 * gets wrong. That is issue #435. The cure is not a better heuristic — no
 * heuristic can separate them — but the reserved marker groups below, which
 * let a source declare its intent instead of hoping the guesser lands right.
 */
export function isBemChildKey (key: string): boolean {
    return /^[a-zA-Z]+$/.test(key) && !key.includes('-')
}

export const TOKEN_GROUP_CHILD = '$child'
export const TOKEN_GROUP_STATE = '$state'

function markedComponentVarName (path: ReadonlyArray<string>): string {
    const [blockName, ...rest] = path
    let name = `origam-${blockName}`
    const propParts: Array<string> = []

    let i = 0
    while (i < rest.length) {
        const part = rest[i++]
        const hasNext = i < rest.length
        if (part === TOKEN_GROUP_CHILD && hasNext) { name += `__${rest[i++]}`; continue }
        if (part === TOKEN_GROUP_STATE && hasNext) { name += `--${rest[i++]}`; continue }
        propParts.push(part)
    }

    return propParts.length === 0 ? name : `${name}---${propParts.join('-')}`
}

/*********************************************************
 * componentTokenVarName
 *
 * @description
 * CSS variable name (WITHOUT the leading `--`) of a token coming from a component source.
 ********************************************************/
function componentTokenVarName (path: ReadonlyArray<string>): string {
    if (path.includes(TOKEN_GROUP_CHILD) || path.includes(TOKEN_GROUP_STATE)) {
        return markedComponentVarName(path)
    }

    const [blockName, ...rest] = path

    if (rest.length === 0) {
        return `origam-${blockName}`
    }

    if (rest.length > 1 && TOKEN_INTENT_STATES.has(rest[0])) {
        const [state, ...propParts] = rest
        return `origam-${blockName}--${state}---${propParts.join('-')}`
    }

    if (rest.length > 1 && isBemChildKey(rest[0])) {
        const [child, ...propParts] = rest
        if (propParts.length > 1 && TOKEN_INTENT_STATES.has(propParts[0])) {
            const [state, ...innerProp] = propParts
            return `origam-${blockName}__${child}--${state}---${innerProp.join('-')}`
        }
        return `origam-${blockName}__${child}---${propParts.join('-')}`
    }

    return `origam-${blockName}---${rest.join('-')}`
}

/**
 * Resolve a token path to its origam CSS variable name (WITHOUT the leading
 * `--`). `isComponent` is `true` when the token originates from a
 * `tokens/component/*.json` source; `false` for primitive / semantic tokens.
 */
export function tokenPathToCssVarName (path: ReadonlyArray<string>, isComponent: boolean): string {
    if (isComponent) return componentTokenVarName(path)

    if (path.length === 2) {
        return `origam-${path[0]}---${path[1]}`
    }
    if (path.length === 3) {
        return `origam-${path[0]}__${path[1]}---${path[2]}`
    }
    if (path.length === 4) {
        return `origam-${path[0]}__${path[1]}--${path[2]}---${path[3]}`
    }
    return `origam-${path.join('-')}`
}

/**
 * Convenience wrapper that returns the full custom-property reference,
 * `--origam-…`, ready to drop into a stylesheet declaration or `style`
 * binding.
 */
export function tokenPathToCssVar (path: ReadonlyArray<string>, isComponent: boolean): string {
    return `--${tokenPathToCssVarName(path, isComponent)}`
}

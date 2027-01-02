import { MASK_TOKEN_KIND } from '../../enums/TextField/text-field.enum'

import type { IMaskApplyResult, IMaskToken } from '../../interfaces/Commons/mask.interface'

import type { TMaskTokenKind } from '../../types/TextField/text-field.type'

/*********************************************************
 * Applying a mask
 *
 * @description
 * The literals of the pattern are removed from the input, since a pasted value
 * may contain them, then the slots are filled from left to right. Characters
 * that do not fit are dropped silently.
 ********************************************************/

const TOKEN_CACHE = new Map<string, Array<IMaskToken>>()

export function parsePattern (pattern: string): Array<IMaskToken> {
    if (TOKEN_CACHE.has(pattern)) {
        return TOKEN_CACHE.get(pattern)!
    }

    const tokens: Array<IMaskToken> = []
    for (const char of pattern) {
        if (char === '#') {
            tokens.push({kind: MASK_TOKEN_KIND.DIGIT, char: '#', consumer: true})
        } else if (char === 'A') {
            tokens.push({kind: MASK_TOKEN_KIND.LETTER, char: 'A', consumer: true})
        } else if (char === '*') {
            tokens.push({kind: MASK_TOKEN_KIND.ANY, char: '*', consumer: true})
        } else {
            tokens.push({kind: MASK_TOKEN_KIND.LITERAL, char, consumer: false})
        }
    }

    TOKEN_CACHE.set(pattern, tokens)
    return tokens
}

const isDigit = (c: string): boolean => c >= '0' && c <= '9'
const isLetter = (c: string): boolean =>
    (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')

const LITERALS_CACHE = new Map<string, Set<string>>()
function literalSetOf (pattern: string): Set<string> {
    if (LITERALS_CACHE.has(pattern)) return LITERALS_CACHE.get(pattern)!
    const set = new Set<string>()
    for (const tok of parsePattern(pattern)) {
        if (!tok.consumer) set.add(tok.char)
    }
    LITERALS_CACHE.set(pattern, set)
    return set
}

function stripLiterals (raw: string, pattern: string): string {
    const literals = literalSetOf(pattern)
    let out = ''
    for (const c of raw) {
        if (literals.has(c)) continue
        out += c
    }
    return out
}

/*********************************************************
 * matchesKind
 *
 * @description
 * Does the character fit a consumer slot of this kind?
 ********************************************************/
function matchesKind (kind: TMaskTokenKind, c: string): boolean {
    if (kind === MASK_TOKEN_KIND.DIGIT) return isDigit(c)
    if (kind === MASK_TOKEN_KIND.LETTER) return isLetter(c)

    return kind === MASK_TOKEN_KIND.ANY
}

/**
 * Walk the pattern and consume the (pre-stripped) input
 * char-by-char. Mismatching characters are dropped.
 */
export function applyMask (value: string, pattern: string): IMaskApplyResult {
    if (!pattern) {
        return {masked: value ?? '', unmasked: value ?? '', complete: false}
    }

    const tokens = parsePattern(pattern)
    const stripped = stripLiterals(value ?? '', pattern)

    let masked = ''
    let unmasked = ''
    let consumed = 0
    let filledConsumers = 0
    const totalConsumers = tokens.reduce(
        (acc, t) => acc + (t.consumer ? 1 : 0),
        0
    )

    for (const tok of tokens) {
        if (!tok.consumer) {
            if (consumed < stripped.length || unmasked.length > 0) {
                masked += tok.char
            }
            continue
        }

        let matched: string | null = null
        while (consumed < stripped.length) {
            const c = stripped[consumed++]
            if (matchesKind(tok.kind, c)) {
                matched = c
                break
            }
        }

        if (matched === null) {
            break
        }

        masked += matched
        unmasked += matched
        filledConsumers++
    }

    const complete = filledConsumers === totalConsumers && totalConsumers > 0

    return {masked, unmasked, complete}
}

/**
 * Returns just the unmasked value — handy from outside
 * code that already knows its mask but only wants the
 * raw characters.
 */
export function unmaskValue (value: string, pattern: string): string {
    return applyMask(value, pattern).unmasked
}

/*********************************************************
 * chartPointValue
 *
 * @description
 * Numeric value of a series entry given as a number or a `{ y }`
 * point; `null` and `undefined` give 0.
 *
 * @param raw Number or `{ y }` point.
 * @returns The numeric value.
 ********************************************************/
export function chartPointValue (raw: unknown): number {
    if (raw == null) return 0

    return typeof raw === 'number' ? raw : (raw as { y: number }).y
}

/*********************************************************
 * chartSafeValue
 *
 * @description
 * Like `chartPointValue`, but non-finite and negative values also
 * give 0.
 *
 * @remarks
 * The clamped shape is the one the pictorial chart sizes its icons
 * from.
 *
 * @param raw Number or `{ y }` point.
 * @returns A finite, non-negative number.
 ********************************************************/
export function chartSafeValue (raw: unknown): number {
    const value = chartPointValue(raw)

    return Number.isFinite(value) && value >= 0 ? value : 0
}

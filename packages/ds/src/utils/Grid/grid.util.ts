/*********************************************************
 * Grid serialisation (#1170)
 *
 * @description
 * Shared by `<OrigamGrid>` and `<OrigamList>`. Tracks: number = `repeat(N, 1fr)`, string verbatim, string[] joined by a space. Gap: size token = `var(--origam-grid---gap-{token})`, number = px, string verbatim.
 ********************************************************/
import { GRID_GAP_SIZE_VAR } from '../../consts/Grid/grid.const'

import type { TGridTracks } from '../../interfaces/Grid/grid.interface'
import type { TGridGap, TGridGapSize } from '../../types/Grid/grid.type'

/*********************************************************
 * serialiseGridTracks
 *
 * @description
 * Converts a tracks value to CSS: a number repeats equal columns, an
 * array is joined.
 *
 * @param value Column count, track list or CSS string.
 * @returns The CSS template, or `undefined`.
 ********************************************************/
export function serialiseGridTracks (value: TGridTracks | undefined): string | undefined {
    if (value == null) return undefined
    if (typeof value === 'number') {
        if (!Number.isFinite(value) || value < 1) return undefined

        return `repeat(${ Math.floor(value) }, 1fr)`
    }
    if (Array.isArray(value)) return value.join(' ')

    return String(value)
}

/*********************************************************
 * serialiseGridGap
 *
 * @description
 * Converts a gap value to CSS: a number is pixels, a size name is a
 * token, other strings are kept.
 *
 * @param value Number, size name or CSS length.
 * @returns The CSS gap, or `undefined`.
 ********************************************************/
export function serialiseGridGap (value: TGridGap | undefined): string | undefined {
    if (value == null) return undefined
    if (typeof value === 'number') {
        if (!Number.isFinite(value)) return undefined

        return `${ value }px`
    }
    if (typeof value === 'string') {
        if (value in GRID_GAP_SIZE_VAR) return GRID_GAP_SIZE_VAR[value as TGridGapSize]

        return value
    }

    return undefined
}

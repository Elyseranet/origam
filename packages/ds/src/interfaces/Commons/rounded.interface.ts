import type { TBoxValue } from '../../types/Commons/box-value.type'

/**
 * Corner-radius surface.
 *
 * Precedence — SPECIFIC beats GLOBAL, same grammar as `IPaddingProps` /
 * `IMarginProps` / `IBorderProps`, with three rungs instead of four (there
 * is no logical-AXIS form for corners — a corner belongs to both axes at
 * once):
 *
 *   1. `rounded`                   — global shorthand
 *   2. `roundedStartStart` / `roundedStartEnd` /
 *      `roundedEndStart` / `roundedEndEnd`      — logical corner
 *   3. `roundedTopLeft` / `roundedTopRight` /
 *      `roundedBottomLeft` / `roundedBottomRight`  — physical corner
 *
 * A corner prop only overrides the corner it targets — `rounded="lg"` plus
 * `roundedTopLeft="0px"` flattens one corner and leaves the other three at
 * `lg`. See `resolveRoundedCornerValue` for the accepted value forms.
 *
 * ⚠️ Rungs 2 and 3 are EQUALLY specific — `roundedStartStart` and
 * `roundedTopLeft` are the same corner in LTR horizontal-tb, so the
 * tiebreak is a choice, not a derivation. The physical one wins, the same
 * direction `ROUNDED_CORNER_MAP` already documents against the shorthand's
 * logical output. Pick one grid per component.
 */
export interface IRoundedProps {
    /**
     * Corner-radius selector. Three modes:
     *  - **named variant** (`'small' | 'default' | 'large' | …`,
     *    cf. `ROUNDED` enum) → emits `--rounded-{name}` class so the
     *    component's SCSS can pick the right token rung.
     *  - **boolean `true`** (or empty string `''`) → emits the legacy
     *    `--rounded` class for components that only have a single rounded
     *    state (e.g. `OrigamBtn` defaulting to `radius.2xl`).
     *  - **CSS value** (`'4px'`, `'4px 0 4px 0'`, `100`) → emits inline
     *    `border-radius` declarations via `useRounded.roundedStyles`.
     */
    rounded?: boolean | number | string | null
    /**
     * Top-right corner only. Takes the same vocabulary as `rounded`
     * (`8`, `'8px'`, `'md'`, `'large'`, `'var(…)'`), minus `shaped` /
     * `shaped-invert` which are asymmetric by definition.
     */
    roundedTopRight?: TBoxValue
    /** Top-left corner only. Same vocabulary as `roundedTopRight`. */
    roundedTopLeft?: TBoxValue
    /** Bottom-left corner only. Same vocabulary as `roundedTopRight`. */
    roundedBottomLeft?: TBoxValue
    /** Bottom-right corner only. Same vocabulary as `roundedTopRight`. */
    roundedBottomRight?: TBoxValue
    /*********************************************************
     * roundedStartStart
     *
     * @description
     * Radius of the block-start, inline-start corner: top left in left-to-right text.
     * The name reads block then inline. Overrides `rounded`; `roundedTopLeft`
     * overrides it.
     *
     * @remarks
     * The four logical corners emit the native
     * `border-start-start-radius` family, like the 4-value `rounded`.
     * The name is not a clockwise walk: swapping its two halves silently
     * rounds the opposite corner. `shaped` and `shaped-invert` are not
     * accepted, being asymmetric by definition.
     ********************************************************/
    roundedStartStart?: TBoxValue
    /*********************************************************
     * roundedStartEnd
     *
     * @description
     * Radius of the block-start, inline-end corner: top right in left-to-right text.
     * Overrides `rounded`; `roundedTopRight` overrides it.
     ********************************************************/
    roundedStartEnd?: TBoxValue
    /*********************************************************
     * roundedEndStart
     *
     * @description
     * Radius of the block-end, inline-start corner: bottom left in left-to-right text.
     * Overrides `rounded`; `roundedBottomLeft` overrides it.
     ********************************************************/
    roundedEndStart?: TBoxValue
    /*********************************************************
     * roundedEndEnd
     *
     * @description
     * Radius of the block-end, inline-end corner: bottom right in left-to-right text.
     * Overrides `rounded`; `roundedBottomRight` overrides it.
     ********************************************************/
    roundedEndEnd?: TBoxValue
}

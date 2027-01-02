/**
 * Predefined corner-radius variants. Mirrors the origam-design-system
 * taxonomy so consumers can swap design systems without re-learning the
 * `rounded` API. Each value is also a class suffix
 * (`origam-btn--rounded-large`) and maps 1:1 to a token rung in
 * `tokens/primitive.json` under `radius.*`.
 */
export enum ROUNDED {
    /** Extra small corner radius (2px). */
    X_SMALL = 'x-small',
    /** Small corner radius (4px). */
    SMALL = 'small',
    /** Component default radius — resolved from the component token. */
    DEFAULT = 'default',
    /** Medium corner radius (8px). */
    MEDIUM = 'medium',
    /** Large corner radius (12px). */
    LARGE = 'large',
    /** Extra large corner radius (16px). */
    X_LARGE = 'x-large',
    /** Pill shape — fully rounded left/right ends. */
    SHAPED = 'shaped',
    /** Inverted pill — concave corners on the ends. */
    SHAPED_INVERT = 'shaped-invert'
}

/*********************************************************
 * ROUNDED_TOKEN
 *
 * @description
 * Radius token steps accepted by `rounded`, from `none` to `full`. `full`
 * gives a circle or a pill.
 *
 * @remarks
 * Separate from `ROUNDED` on purpose: that one names a component scale and
 * intent (`shaped`), this one a radius step. `x-small` and `xs` are not
 * interchangeable.
 ********************************************************/
export enum ROUNDED_TOKEN {
    /** No radius. */
    NONE = 'none',
    /** Extra small radius. */
    XS = 'xs',
    /** Small radius. */
    SM = 'sm',
    /** Medium radius. */
    MD = 'md',
    /** Large radius. */
    LG = 'lg',
    /** Extra large radius. */
    XL = 'xl',
    /** `2xl` radius, above `xl`. */
    XL2 = '2xl',
    /** Circle or pill. */
    FULL = 'full'
}

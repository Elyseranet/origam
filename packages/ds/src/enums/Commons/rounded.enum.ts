/**
 * Predefined corner-radius variants. Mirrors the origam-design-system
 * taxonomy so consumers can swap design systems without re-learning the
 * `rounded` API. Each value is also a class suffix
 * (`origam-btn--rounded-large`) and maps 1:1 to a token rung in
 * `tokens/primitive.json` under `radius.*`.
 */
export enum ROUNDED {
    X_SMALL = 'x-small',
    SMALL = 'small',
    DEFAULT = 'default',
    MEDIUM = 'medium',
    LARGE = 'large',
    X_LARGE = 'x-large',
    SHAPED = 'shaped',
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
    NONE = 'none',
    XS = 'xs',
    SM = 'sm',
    MD = 'md',
    LG = 'lg',
    XL = 'xl',
    XL2 = '2xl',
    FULL = 'full'
}

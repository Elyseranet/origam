/**
 * Predefined corner-radius variants. Mirrors the origam-design-system
 * taxonomy so consumers can swap design systems without re-learning the
 * `rounded` API. Each value is also a class suffix
 * (`origam-btn--rounded-large`) and maps 1:1 to a token rung in
 * `tokens/primitive.json` under `radius.*`.
 */
export enum ROUNDED {
    /*********************************************************
     * X_SMALL
     *
     * @description
     * Extra small corner radius (2px).
     ********************************************************/
    X_SMALL = 'x-small',
    /*********************************************************
     * SMALL
     *
     * @description
     * Small corner radius (4px).
     ********************************************************/
    SMALL = 'small',
    /*********************************************************
     * DEFAULT
     *
     * @description
     * Component default radius — resolved from the component token.
     ********************************************************/
    DEFAULT = 'default',
    /*********************************************************
     * MEDIUM
     *
     * @description
     * Medium corner radius (8px).
     ********************************************************/
    MEDIUM = 'medium',
    /*********************************************************
     * LARGE
     *
     * @description
     * Large corner radius (12px).
     ********************************************************/
    LARGE = 'large',
    /*********************************************************
     * X_LARGE
     *
     * @description
     * Extra large corner radius (16px).
     ********************************************************/
    X_LARGE = 'x-large',
    /*********************************************************
     * SHAPED
     *
     * @description
     * Pill shape — fully rounded left/right ends.
     ********************************************************/
    SHAPED = 'shaped',
    /*********************************************************
     * SHAPED_INVERT
     *
     * @description
     * Inverted pill — concave corners on the ends.
     ********************************************************/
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
    /*********************************************************
     * NONE
     *
     * @description
     * No radius.
     ********************************************************/
    NONE = 'none',
    /*********************************************************
     * XS
     *
     * @description
     * Extra small radius.
     ********************************************************/
    XS = 'xs',
    /*********************************************************
     * SM
     *
     * @description
     * Small radius.
     ********************************************************/
    SM = 'sm',
    /*********************************************************
     * MD
     *
     * @description
     * Medium radius.
     ********************************************************/
    MD = 'md',
    /*********************************************************
     * LG
     *
     * @description
     * Large radius.
     ********************************************************/
    LG = 'lg',
    /*********************************************************
     * XL
     *
     * @description
     * Extra large radius.
     ********************************************************/
    XL = 'xl',
    /*********************************************************
     * XL2
     *
     * @description
     * `2xl` radius, above `xl`.
     ********************************************************/
    XL2 = '2xl',
    /*********************************************************
     * FULL
     *
     * @description
     * Circle or pill.
     ********************************************************/
    FULL = 'full'
}

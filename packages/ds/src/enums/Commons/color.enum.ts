/*********************************************************
 * BG_FG_ROLE
 *
 * @description
 * Visual state used to resolve a colour: `default`, `hover` or `active`.
 * Disabled has no role of its own: it is rendered as an opacity veil.
 *
 * @remarks
 * Do not add a `disabled` member: the feedback intents declare no disabled
 * token, and a `var()` that fails at computed-value time erases the surface.
 ********************************************************/
export enum BG_FG_ROLE {
    /*********************************************************
     * DEFAULT
     *
     * @description
     * Resting state.
     ********************************************************/
    DEFAULT = 'default',
    /*********************************************************
     * HOVER
     *
     * @description
     * Pointer over the element.
     ********************************************************/
    HOVER = 'hover',
    /*********************************************************
     * ACTIVE
     *
     * @description
     * Pressed or selected element.
     ********************************************************/
    ACTIVE = 'active'
}

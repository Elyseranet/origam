/*********************************************************
 * IAttachProps
 *
 * @description
 * Where the floating part of a component is teleported.
 *
 * @remarks
 * Resolved by `useTeleport()`, the single consumption point of the
 * DS.
 ********************************************************/
export interface IAttachProps {
    /*********************************************************
     * attach
     *
     * @description
     * `true` renders in place; unset or `false` uses `document.body`; a CSS selector
     * or an element is used as the container. `null` selects the own default container
     * of components that have one, such as the drawer.
     *
     * @remarks
     * Vue casts an absent `Boolean`-typed prop to `false` when the
     * component declares no default, so unset and `false` are the same.
     * A component whose default is not `body` therefore needs `null` as
     * a third state.
     ********************************************************/
    attach?: boolean | string | Element | null
}

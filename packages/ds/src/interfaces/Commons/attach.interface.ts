/*********************************************************
 * IAttachProps
 *
 * @description
 * Where the floating part of a component is teleported.
 ********************************************************/
export interface IAttachProps {
    /*********************************************************
     * attach
     *
     * @description
     * `true` renders in place; unset or `false` uses `document.body`; a CSS selector
     * or an element is used as the container. `null` selects the own default container
     * of components that have one, such as the drawer.
     ********************************************************/
    attach?: boolean | string | Element | null
}

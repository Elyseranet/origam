export interface IFocusProps {
    /*********************************************************
     * focused
     *
     * @description
     * Forces the focused state.
     ********************************************************/
    focused?: boolean
}

/** Emit signature for components that propagate focus state changes. */
export interface IFocusEmits {
    /*********************************************************
     * update:focused
     *
     * @description
     * The focus state changed.
     ********************************************************/
    (e: 'update:focused', value: any): void
}

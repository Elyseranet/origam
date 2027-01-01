export enum TRANSITION_MODE {
    /*********************************************************
     * IN_OUT
     *
     * @description
     * New element transitions in first, then the current element transitions out.
     ********************************************************/
    IN_OUT = 'in-out',
    /*********************************************************
     * OUT_IN
     *
     * @description
     * Current element transitions out first, then the new element transitions in.
     ********************************************************/
    OUT_IN = 'out-in',
    /*********************************************************
     * DEFAULT
     *
     * @description
     * Both enter and leave transitions happen simultaneously (Vue default).
     ********************************************************/
    DEFAULT = 'default'
}

export enum EASING {
    STANDARD = 'cubic-bezier(0.4, 0, 0.2, 1)',
    DECELERATE = 'cubic-bezier(0.0, 0, 0.2, 1)',
    ACCELERATE = 'cubic-bezier(0.4, 0, 1, 1)'
}

export enum TRANSITION_MODE {
    /** New element transitions in first, then the current element transitions out. */
    IN_OUT = 'in-out',
    /** Current element transitions out first, then the new element transitions in. */
    OUT_IN = 'out-in',
    /** Both enter and leave transitions happen simultaneously (Vue default). */
    DEFAULT = 'default'
}

export enum EASING {
    STANDARD = 'cubic-bezier(0.4, 0, 0.2, 1)',
    DECELERATE = 'cubic-bezier(0.0, 0, 0.2, 1)',
    ACCELERATE = 'cubic-bezier(0.4, 0, 1, 1)'
}

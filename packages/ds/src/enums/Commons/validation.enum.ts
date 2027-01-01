export enum VALIDATE_ON {
    /*********************************************************
     * BLUR
     *
     * @description
     * Validate when the field loses focus.
     ********************************************************/
    BLUR = 'blur',
    /*********************************************************
     * INPUT
     *
     * @description
     * Validate on every keystroke / value change.
     ********************************************************/
    INPUT = 'input',
    /*********************************************************
     * SUBMIT
     *
     * @description
     * Validate only when the form is submitted.
     ********************************************************/
    SUBMIT = 'submit',
    /*********************************************************
     * LAZY_BLUR
     *
     * @description
     * Lazy + blur — defers the first validation until blur, then validates on each change.
     ********************************************************/
    LAZY_BLUR = 'lazy blur',
    /*********************************************************
     * LAZY_INPUT
     *
     * @description
     * Lazy + input — defers the first validation, then validates on each input event.
     ********************************************************/
    LAZY_INPUT = 'lazy input',
    /*********************************************************
     * LAZY_SUBMIT
     *
     * @description
     * Lazy + submit — defers until first submit, then validates normally.
     ********************************************************/
    LAZY_SUBMIT = 'lazy submit',
    /*********************************************************
     * BLUR_LAZY
     *
     * @description
     * Alias of LAZY_BLUR — blur then lazy re-validation.
     ********************************************************/
    BLUR_LAZY = 'blur lazy',
    /*********************************************************
     * INPUT_LAZY
     *
     * @description
     * Alias of LAZY_INPUT — input then lazy re-validation.
     ********************************************************/
    INPUT_LAZY = 'input lazy',
    /*********************************************************
     * SUBMIT_LAZY
     *
     * @description
     * Alias of LAZY_SUBMIT — submit then lazy re-validation.
     ********************************************************/
    SUBMIT_LAZY = 'submit lazy',
    /*********************************************************
     * LAZY
     *
     * @description
     * Defers all validation until explicitly triggered (e.g. form submit).
     ********************************************************/
    LAZY = 'lazy',
}

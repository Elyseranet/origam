export enum VALIDATE_ON {
    /** Validate when the field loses focus. */
    BLUR = 'blur',
    /** Validate on every keystroke / value change. */
    INPUT = 'input',
    /** Validate only when the form is submitted. */
    SUBMIT = 'submit',
    /** Lazy + blur — defers the first validation until blur, then validates on each change. */
    LAZY_BLUR = 'lazy blur',
    /** Lazy + input — defers the first validation, then validates on each input event. */
    LAZY_INPUT = 'lazy input',
    /** Lazy + submit — defers until first submit, then validates normally. */
    LAZY_SUBMIT = 'lazy submit',
    /** Alias of LAZY_BLUR — blur then lazy re-validation. */
    BLUR_LAZY = 'blur lazy',
    /** Alias of LAZY_INPUT — input then lazy re-validation. */
    INPUT_LAZY = 'input lazy',
    /** Alias of LAZY_SUBMIT — submit then lazy re-validation. */
    SUBMIT_LAZY = 'submit lazy',
    /** Defers all validation until explicitly triggered (e.g. form submit). */
    LAZY = 'lazy',
}

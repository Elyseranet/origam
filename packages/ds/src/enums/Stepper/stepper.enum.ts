/**
 * Resolved status of a single `<OrigamStepperItem>`. Drives the
 * indicator icon (check / exclamation / index number) and the
 * `origam-stepper-item--{status}` modifier class.
 */
export enum STEPPER_ITEM_STATUS {
    /*********************************************************
     * PENDING
     *
     * @description
     * Step not reached yet.
     ********************************************************/
    PENDING = 'pending',
    /*********************************************************
     * ACTIVE
     *
     * @description
     * Current step.
     ********************************************************/
    ACTIVE = 'active',
    /*********************************************************
     * DONE
     *
     * @description
     * Completed step.
     ********************************************************/
    DONE = 'done',
    /*********************************************************
     * ERROR
     *
     * @description
     * Step in error.
     ********************************************************/
    ERROR = 'error'
}

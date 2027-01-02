/**
 * Resolved status of a single `<OrigamStepperItem>`. Drives the
 * indicator icon (check / exclamation / index number) and the
 * `origam-stepper-item--{status}` modifier class.
 */
export enum STEPPER_ITEM_STATUS {
    /** Step not reached yet. */
    PENDING = 'pending',
    /** Current step. */
    ACTIVE = 'active',
    /** Completed step. */
    DONE = 'done',
    /** Step in error. */
    ERROR = 'error'
}

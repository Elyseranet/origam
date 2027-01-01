/*********************************************************
 * IMessageProps
 *
 * @description
 * The prop bag `useMessage` reads from — the `messages` / `errorMessages`
 * / `hint` triad shared by `OrigamForm` (and any future consumer that
 * wants the same "what should I display under the field" resolution).
 ********************************************************/
export interface IMessageProps {
    /*********************************************************
     * messages
     *
     * @description
     * Messages shown below the control.
     ********************************************************/
    messages?: Array<string> | string
    /*********************************************************
     * errorMessages
     *
     * @description
     * Error messages, shown instead of the other messages.
     ********************************************************/
    errorMessages?: Array<string> | string
    /*********************************************************
     * hint
     *
     * @description
     * Help text shown when there is no message or error.
     ********************************************************/
    hint?: string
}

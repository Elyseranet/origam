/*********************************************************
 * TEXT_TRANSFORM
 *
 * @description
 * CSS `text-transform` keywords accepted by the `textTransform` prop, emitted
 * as is.
 ********************************************************/
export enum TEXT_TRANSFORM {
    /*********************************************************
     * NONE
     *
     * @description
     * Text as written.
     ********************************************************/
    NONE = 'none',
    /*********************************************************
     * UPPERCASE
     *
     * @description
     * All capitals.
     ********************************************************/
    UPPERCASE = 'uppercase',
    /*********************************************************
     * LOWERCASE
     *
     * @description
     * All lowercase.
     ********************************************************/
    LOWERCASE = 'lowercase',
    /*********************************************************
     * CAPITALIZE
     *
     * @description
     * First letter of each word in capitals.
     ********************************************************/
    CAPITALIZE = 'capitalize'
}

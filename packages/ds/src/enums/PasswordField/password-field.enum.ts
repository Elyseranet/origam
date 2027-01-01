/**
 * Discrete strength bucket emitted by `computeStrength()`. Doubles as
 * the CSS modifier on the strength-bar segments
 * (`origam-password-field__strength-segment--{level}`) and as the
 * lookup key into `--origam-password-field__strength---bg-{level}`.
 */
export enum PASSWORD_STRENGTH_LEVEL {
    /*********************************************************
     * WEAK
     *
     * @description
     * Weak password.
     ********************************************************/
    WEAK = 'weak',
    /*********************************************************
     * FAIR
     *
     * @description
     * Fair password.
     ********************************************************/
    FAIR = 'fair',
    /*********************************************************
     * GOOD
     *
     * @description
     * Good password.
     ********************************************************/
    GOOD = 'good',
    /*********************************************************
     * STRONG
     *
     * @description
     * Strong password.
     ********************************************************/
    STRONG = 'strong'
}

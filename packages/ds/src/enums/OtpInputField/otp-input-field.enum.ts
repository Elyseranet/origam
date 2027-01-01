export enum OTP_INPUT_FIELD_TYPE {
    /*********************************************************
     * TEXT
     *
     * @description
     * Plain text input — characters are visible as the user types.
     ********************************************************/
    TEXT = 'text',
    /*********************************************************
     * NUMBER
     *
     * @description
     * Numeric input — triggers a numeric keyboard on mobile devices.
     ********************************************************/
    NUMBER = 'number',
    /*********************************************************
     * PASSWORD
     *
     * @description
     * Password input — characters are masked for security.
     ********************************************************/
    PASSWORD = 'password',
}
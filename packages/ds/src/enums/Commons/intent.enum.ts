/*********************************************************
 * INTENT
 *
 * @description
 * Semantic colour intents accepted by components with an intent or colour prop
 * (Btn, Chip, Alert, Badge, …). They map to the `action` and `feedback` colour
 * tokens of the theme.
 *
 * @remarks
 * Token names: `--origam-color__action--{intent}---*` and
 * `--origam-color__feedback--{intent}---*`; component vars follow
 * `--origam-{component}--{intent}---{prop}`.
 ********************************************************/
export enum INTENT {
    /*********************************************************
     * NEUTRAL
     *
     * @description
     * Neutral colours, without a particular meaning.
     ********************************************************/
    NEUTRAL = 'neutral',
    /*********************************************************
     * PRIMARY
     *
     * @description
     * Primary action colour.
     ********************************************************/
    PRIMARY = 'primary',
    /*********************************************************
     * SECONDARY
     *
     * @description
     * Secondary action colour.
     ********************************************************/
    SECONDARY = 'secondary',
    /*********************************************************
     * ACCENT
     *
     * @description
     * Accent colour.
     ********************************************************/
    ACCENT = 'accent',
    /*********************************************************
     * GHOST
     *
     * @description
     * Ghost action colour.
     ********************************************************/
    GHOST = 'ghost',
    /*********************************************************
     * SUCCESS
     *
     * @description
     * Success feedback.
     ********************************************************/
    SUCCESS = 'success',
    /*********************************************************
     * WARNING
     *
     * @description
     * Warning feedback.
     ********************************************************/
    WARNING = 'warning',
    /*********************************************************
     * DANGER
     *
     * @description
     * Error or destructive action.
     ********************************************************/
    DANGER = 'danger',
    /*********************************************************
     * INFO
     *
     * @description
     * Information feedback.
     ********************************************************/
    INFO = 'info'
}

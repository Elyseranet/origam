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
    /** Neutral colours, without a particular meaning. */
    NEUTRAL = 'neutral',
    /** Primary action colour. */
    PRIMARY = 'primary',
    /** Secondary action colour. */
    SECONDARY = 'secondary',
    /** Accent colour. */
    ACCENT = 'accent',
    /** Ghost action colour. */
    GHOST = 'ghost',
    /** Success feedback. */
    SUCCESS = 'success',
    /** Warning feedback. */
    WARNING = 'warning',
    /** Error or destructive action. */
    DANGER = 'danger',
    /** Information feedback. */
    INFO = 'info'
}

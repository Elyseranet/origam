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
    NEUTRAL = 'neutral',
    PRIMARY = 'primary',
    SECONDARY = 'secondary',
    ACCENT = 'accent',
    GHOST = 'ghost',
    SUCCESS = 'success',
    WARNING = 'warning',
    DANGER = 'danger',
    INFO = 'info'
}

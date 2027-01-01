/*********************************************************
 * COLOR_MODE
 *
 * @description
 * Colour mode: `auto` (follow the closest ancestor, then the system
 * preference), `light` or `dark`.
 *
 * @remarks
 * Lives in `Commons/` because three unrelated surfaces share it: the
 * `data-mode` axis (`TMode`), the legacy `data-theme` aliases
 * (`TTheme`) and the highlight theme of `<OrigamCode>` (re-exported
 * as `CODE_THEME`).
 ********************************************************/
export enum COLOR_MODE {
    AUTO = 'auto',
    LIGHT = 'light',
    DARK = 'dark'
}

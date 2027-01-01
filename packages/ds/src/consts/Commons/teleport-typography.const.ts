/*********************************************************
 * TELEPORT_TYPOGRAPHY_MEASURE_SELECTOR
 *
 * @description
 * Element of a field whose typography is copied onto its teleported
 * menu.
 *
 * @remarks
 * Measured on `.origam-field`, not on the raw `<input>`, which is
 * not a safe measurement point (see `useTeleportTypography`).
 ********************************************************/
export const TELEPORT_TYPOGRAPHY_MEASURE_SELECTOR = '.origam-field'

/*********************************************************
 * TELEPORT_TYPOGRAPHY_NEUTRAL_FONT_SIZE
 *
 * @description
 * Unstyled font size of a field: when the measured size equals it,
 * teleported menus keep their own size.
 *
 * @remarks
 * At that value nothing diverges, so the bridge stays a no-op
 * instead of forcing this size on every teleported surface.
 ********************************************************/
export const TELEPORT_TYPOGRAPHY_NEUTRAL_FONT_SIZE = '16px'

export const SKIP_LINK_TARGET_ID = 'main-content'

export const SKIP_LINK_HREF = `#${SKIP_LINK_TARGET_ID}`

/**
 * #1582 — un menu de navigation (liens, ou choix de langue) est une DISCLOSURE, pas un `role="menu"` d'application :
 * `menu` n'autorise que des `menuitem`, or le contenu est une liste `role="list"` (axe `aria-required-children`).
 * Le panneau devient un `group`, et le déclencheur ne promet plus un `menu` (`aria-haspopup` retiré).
 */
export const DISCLOSURE_PANEL_ROLE = 'group'
export const DISCLOSURE_ACTIVATOR_PROPS = { 'aria-haspopup': undefined }

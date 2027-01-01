/**
 * Default feedback window (ms) the "Copied!" pill stays visible after
 * a successful `useClipboard()` write. Aligned on the Snackbar default
 * so the visual rhythm stays consistent across the DS.
 */
export const CLIPBOARD_DEFAULT_FEEDBACK_DURATION_MS = 2000

/*********************************************************
 * Default clipboard icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const CLIPBOARD_CHECK_ICON = 'M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z'
export const CLIPBOARD_CONTENT_COPY_ICON = 'M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z'

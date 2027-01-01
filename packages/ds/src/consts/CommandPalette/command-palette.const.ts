/**
 * Default global hotkey combinations for `<OrigamCommandPalette>`. We
 * register both `⌘+K` (macOS) and `Ctrl+K` (Windows / Linux) so the
 * same component works cross-platform without consumer branching.
 *
 * The composable `useHotkey` itself normalises `meta` vs `ctrl` per
 * platform, but we still register both because some hardware /
 * input-method combinations on Linux ship `meta` differently.
 */
export const COMMAND_PALETTE_DEFAULT_HOTKEY: ReadonlyArray<ReadonlyArray<string>> = [
    ['meta', 'k'],
    ['ctrl', 'k']
]

/** Default v-model name of the global palette singleton in `useCommand`. */
export const COMMAND_PALETTE_GLOBAL_ID = 'origam-command-palette-global'

/** Default max-height of the result list (px). */
export const COMMAND_PALETTE_DEFAULT_MAX_HEIGHT = 480

/** Default width of the palette dialog (px). */
export const COMMAND_PALETTE_DEFAULT_WIDTH = 640

/*********************************************************
 * Lone palette stack level
 *
 * @description
 * Stack level of a lone palette: the `--origam-command-palette---z-index` default.
 ********************************************************/
export const COMMAND_PALETTE_Z_INDEX = 1050

/*********************************************************
 * Default command palette icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const COMMAND_PALETTE_LOADING_ICON = 'M12,4V2A10,10 0 0,0 2,12H4A8,8 0 0,1 12,4Z'
export const COMMAND_PALETTE_MAGNIFY_ICON = 'M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z'

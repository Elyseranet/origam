/*********************************************************
 * lite tokens (#1911)
 *
 * @description
 * In Nuxt `lite` mode, the component tier of `light.css` / `dark.css` is served per component through these virtual CSS modules, and only the baseline (every non-component token) stays in the entry stylesheet.
 ********************************************************/
export const LITE_TOKENS_VIRTUAL_PREFIX = 'virtual:origam-tokens/'
export const LITE_TOKENS_BASELINE_FILE = 'origam-tokens-baseline.css'
export const LITE_TOKENS_SHEETS = ['light.css', 'dark.css']
export const LITE_TOKENS_PREFIX = '--origam-'
export const LITE_TOKENS_HEAD_SEPARATOR = /__|--/
export const LITE_TOKENS_NAME_REGEX = /--origam-[\w-]+/g
export const LITE_TOKENS_COMMENT_REGEX = /\/\*[\s\S]*?\*\//g
export const LITE_TOKENS_COMPONENT_FILE_REGEX = /^Origam(\w+)\.vue$/

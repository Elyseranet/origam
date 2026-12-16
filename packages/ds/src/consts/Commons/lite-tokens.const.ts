/*********************************************************
 * lite tokens (#1911)
 *
 * @description
 * In Nuxt `lite` mode, the component tier of `light.css` / `dark.css` is served per component through these virtual CSS modules, and only the baseline (every non-component token, plus the ones the utilities sheet reads) stays in the entry stylesheet.
 ********************************************************/
export const LITE_TOKENS_VIRTUAL_PREFIX = 'virtual:origam-tokens/'
export const LITE_TOKENS_BASELINE_FILE = 'origam-tokens-baseline.css'
export const LITE_TOKENS_SHEETS = ['light.css', 'dark.css']
export const LITE_TOKENS_UTILITIES_SHEET = 'origam-utilities.css'
export const LITE_TOKENS_PREFIX = '--origam-'
export const LITE_TOKENS_HEAD_SEPARATOR = /__|--/
export const LITE_TOKENS_NAME_REGEX = /--origam-[\w-]+/g
export const LITE_TOKENS_COMMENT_REGEX = /\/\*[\s\S]*?\*\//g
export const LITE_TOKENS_LINE_COMMENT_REGEX = /(^|[^:'"`])\/\/.*$/gm
export const LITE_TOKENS_IMPORT_REGEX = /(?:from|import)\s*\(?\s*['"](\.{1,2}\/[^'"]+)['"]/g
export const LITE_TOKENS_MODULE_EXTENSIONS = ['', '.ts', '.js', '.mjs', '/index.ts', '/index.js']
export const LITE_TOKENS_COMPONENT_FILE_REGEX = /^Origam(\w+)\.vue$/

/*********************************************************
 * lite style order (#1911)
 *
 * @description
 * The runtime theme `<style>` blocks `applyTheme()` writes. In lite they are kept after every stylesheet added later (lazy-chunk `<link>`, dev `<style>`), the order full mode has.
 ********************************************************/
export const LITE_THEME_STYLE_SELECTOR = 'style[data-origam-theme]'

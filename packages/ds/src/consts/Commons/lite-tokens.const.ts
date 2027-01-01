/*********************************************************
 * LITE_TOKENS_VIRTUAL_PREFIX
 *
 * @description
 * Prefix of the virtual CSS modules that serve component tokens per
 * component in the Nuxt `lite` mode.
 *
 * @remarks
 * The entry stylesheet keeps only the baseline: every non-component token,
 * plus the ones the utilities sheet reads.
 ********************************************************/
export const LITE_TOKENS_VIRTUAL_PREFIX = 'virtual:origam-tokens/'
/*********************************************************
 * LITE_TOKENS_BASELINE_FILE
 *
 * @description
 * File name of the generated stylesheet holding the tokens shared by
 * all components in the Nuxt `lite` mode.
 ********************************************************/
export const LITE_TOKENS_BASELINE_FILE = 'origam-tokens-baseline.css'
/*********************************************************
 * LITE_TOKENS_SHEETS
 *
 * @description
 * Token stylesheets that are split per component in the Nuxt `lite`
 * mode.
 ********************************************************/
export const LITE_TOKENS_SHEETS = [
    /*********************************************************
     * 'light.css'
     *
     * @description
     * Light theme token sheet read by the lite tokens build.
     ********************************************************/
    'light.css',
    /*********************************************************
     * 'dark.css'
     *
     * @description
     * Dark theme token sheet read by the lite tokens build.
     ********************************************************/
    'dark.css']
/*********************************************************
 * LITE_TOKENS_UTILITIES_SHEET
 *
 * @description
 * Utilities stylesheet whose tokens stay in the shared baseline.
 ********************************************************/
export const LITE_TOKENS_UTILITIES_SHEET = 'origam-utilities.css'
/*********************************************************
 * LITE_TOKENS_PREFIX
 *
 * @description
 * Prefix of the Origam CSS variables.
 ********************************************************/
export const LITE_TOKENS_PREFIX = '--origam-'
/*********************************************************
 * LITE_TOKENS_HEAD_SEPARATOR
 *
 * @description
 * Separator that ends the component part of a token name.
 ********************************************************/
export const LITE_TOKENS_HEAD_SEPARATOR = /__|--/
/*********************************************************
 * LITE_TOKENS_NAME_REGEX
 *
 * @description
 * Matches the Origam CSS variable names in a source.
 ********************************************************/
export const LITE_TOKENS_NAME_REGEX = /--origam-[\w-]+/g
/*********************************************************
 * LITE_TOKENS_COMMENT_REGEX
 *
 * @description
 * Matches block comments, removed before scanning a source.
 ********************************************************/
export const LITE_TOKENS_COMMENT_REGEX = /\/\*[\s\S]*?\*\//g
/*********************************************************
 * LITE_TOKENS_LINE_COMMENT_REGEX
 *
 * @description
 * Matches line comments, removed before scanning a source.
 ********************************************************/
export const LITE_TOKENS_LINE_COMMENT_REGEX = /(^|[^:'"`])\/\/.*$/gm
/*********************************************************
 * LITE_TOKENS_IMPORT_REGEX
 *
 * @description
 * Matches relative imports, followed to find the tokens a module
 * uses.
 ********************************************************/
export const LITE_TOKENS_IMPORT_REGEX = /(?:from|import)\s*\(?\s*['"](\.{1,2}\/[^'"]+)['"]/g
/*********************************************************
 * LITE_TOKENS_MODULE_EXTENSIONS
 *
 * @description
 * Suffixes tried to resolve a relative import.
 ********************************************************/
export const LITE_TOKENS_MODULE_EXTENSIONS = [
    /*********************************************************
     * ''
     *
     * @description
     * Tries a relative import path as written.
     ********************************************************/
    '',
    /*********************************************************
     * '.ts'
     *
     * @description
     * Suffix .ts tried when resolving a relative import.
     ********************************************************/
    '.ts',
    /*********************************************************
     * '.js'
     *
     * @description
     * Suffix .js tried when resolving a relative import.
     ********************************************************/
    '.js',
    /*********************************************************
     * '.mjs'
     *
     * @description
     * Suffix .mjs tried when resolving a relative import.
     ********************************************************/
    '.mjs',
    /*********************************************************
     * '/index.ts'
     *
     * @description
     * Suffix /index.ts tried when resolving a relative import.
     ********************************************************/
    '/index.ts',
    /*********************************************************
     * '/index.js'
     *
     * @description
     * Suffix /index.js tried when resolving a relative import.
     ********************************************************/
    '/index.js']
/*********************************************************
 * LITE_TOKENS_COMPONENT_FILE_REGEX
 *
 * @description
 * Matches an Origam component file name and captures the component
 * name.
 ********************************************************/
export const LITE_TOKENS_COMPONENT_FILE_REGEX = /^Origam(\w+)\.vue$/

/*********************************************************
 * LITE_THEME_STYLE_SELECTOR
 *
 * @description
 * Selector of the runtime theme `<style>` blocks, kept after later
 * stylesheets so theme overrides still win.
 *
 * @remarks
 * The blocks written by `applyTheme()`. In lite they are kept after later
 * lazy-chunk `<link>` and dev `<style>` tags, the order full mode has.
 ********************************************************/
export const LITE_THEME_STYLE_SELECTOR = 'style[data-origam-theme]'

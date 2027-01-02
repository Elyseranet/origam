/**
 * Supported syntax-highlighting languages for `OrigamCode`.
 *
 * Kept in lockstep with the `langs` array passed to `createHighlighter()`
 * inside `code.composable.ts`. Adding a value here is NOT enough — the
 * highlighter must be re-built with the new grammar. See the composable
 * for the bundling story (each lang costs ~50–100 KB of grammar JSON, so
 * we ship a curated subset rather than the full ~200 langs shiki supports).
 */
export enum CODE_LANG {
    /** No syntax highlighting — raw plain text. */
    PLAINTEXT = 'plaintext',
    /** Vue SFC syntax (template, script, style blocks). */
    VUE = 'vue',
    /** TypeScript. */
    TS = 'ts',
    /** JavaScript. */
    JS = 'js',
    /** TypeScript with JSX. */
    TSX = 'tsx',
    /** JavaScript with JSX. */
    JSX = 'jsx',
    /** SCSS (Sass). */
    SCSS = 'scss',
    /** CSS. */
    CSS = 'css',
    /** JSON. */
    JSON = 'json',
    /** Bash / shell script. */
    BASH = 'bash',
    /** HTML. */
    HTML = 'html',
    /** XML. */
    XML = 'xml',
    /** YAML. */
    YAML = 'yaml',
    /** Markdown. */
    MD = 'md'
}

/*********************************************************
 * CODE_THEME
 *
 * @description
 * Theme mode for `OrigamCode`.
 *
 * @description
 * `AUTO` follows the host page's `<html data-theme="…">` attribute (or the
 * `prefers-color-scheme` media query when no attribute is set). `LIGHT` and
 * `DARK` force a specific shiki theme regardless of the page theme.
 *
 * @description
 * The value set is the transverse `COLOR_MODE` vocabulary — re-exported under
 * its historical name rather than redeclared, so the two lists cannot drift
 * apart. `CODE_THEME.AUTO`, `` `${CODE_THEME}` `` and `import { CODE_THEME }
 * from 'origam/enums'` all keep working unchanged.
 ********************************************************/
export { COLOR_MODE as CODE_THEME } from '../Commons/theme.enum'

import { TEXTAREA_TOOLBAR_COMMAND } from '../../enums/TextareaField/textarea-field-rich-toolbar.enum'
import type { TTextareaToolbarCommand } from '../../types/TextareaField/textarea-field-rich-toolbar.type'

/**
 * Default set of toolbar buttons surfaced when the consumer enables
 * `mode="rich"` without overriding `toolbar`. Order is meaningful — it
 * drives the visual layout left-to-right.
 */
export const DEFAULT_TOOLBAR: ReadonlyArray<TTextareaToolbarCommand> = [
    TEXTAREA_TOOLBAR_COMMAND.BOLD,
    TEXTAREA_TOOLBAR_COMMAND.ITALIC,
    TEXTAREA_TOOLBAR_COMMAND.UNDERLINE,
    TEXTAREA_TOOLBAR_COMMAND.LINK,
    TEXTAREA_TOOLBAR_COMMAND.LIST_BULLET,
    TEXTAREA_TOOLBAR_COMMAND.LIST_ORDERED,
    TEXTAREA_TOOLBAR_COMMAND.HEADING,
    TEXTAREA_TOOLBAR_COMMAND.CODE_INLINE,
    TEXTAREA_TOOLBAR_COMMAND.CLEAR_FORMAT
]

/**
 * Tags retained by the HTML sanitiser. Anything outside this allowlist
 * is `unwrap`-ped (children preserved, parent dropped). Scripts and
 * embeddable containers are explicitly *blocked* in
 * `BLOCKED_TAGS` so their text content is also dropped.
 */
export const ALLOWED_TAGS: ReadonlyArray<string> = [
    'p',
    'br',
    /*********************************************************
     * 'strong'
     *
     * @description
     * The strong element is kept by the HTML sanitizer.
     ********************************************************/
    'strong',
    /*********************************************************
     * 'b'
     *
     * @description
     * The b element is kept by the HTML sanitizer.
     ********************************************************/
    'b',
    /*********************************************************
     * 'em'
     *
     * @description
     * The em element is kept by the HTML sanitizer.
     ********************************************************/
    'em',
    /*********************************************************
     * 'i'
     *
     * @description
     * The i element is kept by the HTML sanitizer.
     ********************************************************/
    'i',
    'u',
    'a',
    /*********************************************************
     * 'ul'
     *
     * @description
     * The ul element is kept by the HTML sanitizer.
     ********************************************************/
    'ul',
    /*********************************************************
     * 'ol'
     *
     * @description
     * The ol element is kept by the HTML sanitizer.
     ********************************************************/
    'ol',
    /*********************************************************
     * 'li'
     *
     * @description
     * The li element is kept by the HTML sanitizer.
     ********************************************************/
    'li',
    /*********************************************************
     * 'h1'
     *
     * @description
     * The h1 element is kept by the HTML sanitizer.
     ********************************************************/
    'h1',
    /*********************************************************
     * 'h2'
     *
     * @description
     * The h2 element is kept by the HTML sanitizer.
     ********************************************************/
    'h2',
    /*********************************************************
     * 'h3'
     *
     * @description
     * The h3 element is kept by the HTML sanitizer.
     ********************************************************/
    'h3',
    'code'
]

/**
 * Tags whose subtree is removed wholesale (instead of unwrapped) — the
 * inner text would otherwise leak through. Mirrors the OWASP HTML
 * Sanitizer "blocked content" list.
 */
export const BLOCKED_TAGS: ReadonlyArray<string> = [
    'script',
    'style',
    'iframe',
    /*********************************************************
     * 'object'
     *
     * @description
     * The object element is removed with all its content by the sanitizer.
     ********************************************************/
    'object',
    /*********************************************************
     * 'embed'
     *
     * @description
     * The embed element is removed with all its content by the sanitizer.
     ********************************************************/
    'embed',
    'form',
    /*********************************************************
     * 'svg'
     *
     * @description
     * The svg element is removed with all its content by the sanitizer.
     ********************************************************/
    'svg',
    /*********************************************************
     * 'math'
     *
     * @description
     * The math element is removed with all its content by the sanitizer.
     ********************************************************/
    'math',
    /*********************************************************
     * 'link'
     *
     * @description
     * The link element is removed with all its content by the sanitizer.
     ********************************************************/
    'link',
    /*********************************************************
     * 'meta'
     *
     * @description
     * The meta element is removed with all its content by the sanitizer.
     ********************************************************/
    'meta',
    /*********************************************************
     * 'base'
     *
     * @description
     * The base element is removed with all its content by the sanitizer.
     ********************************************************/
    'base'
]

/**
 * Attribute-level allowlist. Each tag declares the attributes it can
 * keep — anything else is stripped. Values still go through URL-scheme
 * and class-name validation downstream.
 */
export const ALLOWED_ATTRIBUTES: Readonly<Record<string, ReadonlyArray<string>>> = {
    a: ['href', 'class'],
    p: ['class'],
    /*********************************************************
     * ul
     *
     * @description
     * Attributes kept on the ul element: class.
     ********************************************************/
    ul: ['class'],
    /*********************************************************
     * ol
     *
     * @description
     * Attributes kept on the ol element: class.
     ********************************************************/
    ol: ['class'],
    /*********************************************************
     * li
     *
     * @description
     * Attributes kept on the li element: class.
     ********************************************************/
    li: ['class'],
    /*********************************************************
     * h1
     *
     * @description
     * Attributes kept on the h1 element: class.
     ********************************************************/
    h1: ['class'],
    /*********************************************************
     * h2
     *
     * @description
     * Attributes kept on the h2 element: class.
     ********************************************************/
    h2: ['class'],
    /*********************************************************
     * h3
     *
     * @description
     * Attributes kept on the h3 element: class.
     ********************************************************/
    h3: ['class'],
    code: ['class'],
    /*********************************************************
     * strong
     *
     * @description
     * Attributes kept on the strong element: class.
     ********************************************************/
    strong: ['class'],
    /*********************************************************
     * em
     *
     * @description
     * Attributes kept on the em element: class.
     ********************************************************/
    em: ['class'],
    /*********************************************************
     * u
     *
     * @description
     * Attributes kept on the u element: class.
     ********************************************************/
    u: ['class'],
    /*********************************************************
     * b
     *
     * @description
     * Attributes kept on the b element: class.
     ********************************************************/
    b: ['class'],
    /*********************************************************
     * i
     *
     * @description
     * Attributes kept on the i element: class.
     ********************************************************/
    i: ['class']
}

/**
 * URL schemes allowed on `<a href>`. Tested against the start of the
 * trimmed, lower-cased value. Anything else (notably `javascript:`,
 * `data:`, `vbscript:`) is stripped.
 */
export const ALLOWED_URL_SCHEMES: ReadonlyArray<string> = [
    'http:',
    'https:',
    'mailto:',
    'tel:'
]

/**
 * Whitelist prefix for any `class` attribute that survives sanitisation.
 * Lets a future feature emit semantic class names (e.g. `origam-rich--callout`)
 * without re-opening the door to arbitrary class spraying.
 */
export const ALLOWED_CLASS_PREFIX = 'origam-rich--'

/*********************************************************
 * MARKDOWN_WRAPPERS
 *
 * @description
 * Converts the inner text of each supported HTML tag to its Markdown
 * form.
 ********************************************************/
export const MARKDOWN_WRAPPERS: Readonly<Record<string, (inner: string) => string>> = {
    /*********************************************************
     * strong
     *
     * @description
     * Converts strong text to Markdown bold.
     ********************************************************/
    strong: (inner) => inner ? `**${inner}**` : '',
    /*********************************************************
     * b
     *
     * @description
     * Converts b text to Markdown bold.
     ********************************************************/
    b: (inner) => inner ? `**${inner}**` : '',
    /*********************************************************
     * em
     *
     * @description
     * Converts em text to Markdown italic.
     ********************************************************/
    em: (inner) => inner ? `*${inner}*` : '',
    /*********************************************************
     * i
     *
     * @description
     * Converts i text to Markdown italic.
     ********************************************************/
    i: (inner) => inner ? `*${inner}*` : '',
    /*********************************************************
     * u
     *
     * @description
     * Keeps underlined text in a u tag, which Markdown lacks.
     ********************************************************/
    u: (inner) => inner ? `<u>${inner}</u>` : '',
    /*********************************************************
     * code
     *
     * @description
     * Converts code to Markdown inline code.
     ********************************************************/
    code: (inner) => inner ? `\`${inner}\`` : '',
    /*********************************************************
     * p
     *
     * @description
     * Surrounds a paragraph with blank lines.
     ********************************************************/
    p: (inner) => inner ? `\n\n${inner}\n\n` : '',
    /*********************************************************
     * h1
     *
     * @description
     * Converts h1 to a level 1 Markdown heading.
     ********************************************************/
    h1: (inner) => inner ? `\n\n# ${inner}\n\n` : '',
    /*********************************************************
     * h2
     *
     * @description
     * Converts h2 to a level 2 Markdown heading.
     ********************************************************/
    h2: (inner) => inner ? `\n\n## ${inner}\n\n` : '',
    /*********************************************************
     * h3
     *
     * @description
     * Converts h3 to a level 3 Markdown heading.
     ********************************************************/
    h3: (inner) => inner ? `\n\n### ${inner}\n\n` : ''
}

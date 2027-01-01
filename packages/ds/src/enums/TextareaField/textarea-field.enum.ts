/**
 * Render mode for `OrigamTextareaField`.
 *
 * - `PLAIN` keeps the legacy `<textarea>` element + the historical
 *   v-model contract (raw string).
 * - `RICH` swaps the textarea for a `contenteditable` surface wrapped by
 *   the standard Field shell. The v-model becomes sanitised HTML (or
 *   Markdown, depending on the `output` prop).
 */
export enum TEXTAREA_MODE {
    /*********************************************************
     * PLAIN
     *
     * @description
     * Legacy mode — uses a native <textarea> element with a raw string v-model.
     ********************************************************/
    PLAIN = 'plain',
    /*********************************************************
     * RICH
     *
     * @description
     * Rich text mode — uses a contenteditable surface; v-model emits sanitised HTML or Markdown depending
     * on the output prop.
     ********************************************************/
    RICH = 'rich'
}

/**
 * Output format of the rich-text textarea — controls how the editor's
 * DOM is serialised back into the v-model string.
 *
 * - `HTML` emits sanitised HTML (allowlist on tags + attributes + URL
 *   schemes).
 * - `MARKDOWN` emits a CommonMark-flavoured subset (bold, italic, links,
 *   lists, headings, code). `<u>` is preserved verbatim because vanilla
 *   Markdown has no underline syntax.
 */
export enum TEXTAREA_OUTPUT {
    /*********************************************************
     * HTML
     *
     * @description
     * Emits sanitised HTML (allowlisted tags, attributes and URL schemes).
     ********************************************************/
    HTML = 'html',
    /*********************************************************
     * MARKDOWN
     *
     * @description
     * Emits CommonMark-flavoured Markdown (bold, italic, links, lists, headings, code). Underline is
     * preserved verbatim.
     ********************************************************/
    MARKDOWN = 'markdown'
}

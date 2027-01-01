/**
 * Identifiers for every rich-text toolbar command. These strings drive
 * the toolbar `*Props` contract, the `format` emit payload and the
 * keyboard shortcut map. Keep them in sync with `DEFAULT_TOOLBAR` and
 * the `useTextareaRich` composable's command switch.
 */
export enum TEXTAREA_TOOLBAR_COMMAND {
    /** Toggle bold formatting on the selection. */
    BOLD = 'bold',
    /** Toggle italic formatting on the selection. */
    ITALIC = 'italic',
    /** Toggle underline formatting on the selection. */
    UNDERLINE = 'underline',
    /** Insert or edit a hyperlink on the selection. */
    LINK = 'link',
    /** Toggle an unordered (bullet) list. */
    LIST_BULLET = 'list-bullet',
    /** Toggle an ordered (numbered) list. */
    LIST_ORDERED = 'list-ordered',
    /** Apply heading level 1 to the current block. */
    HEADING_1 = 'heading-1',
    /** Apply heading level 2 to the current block. */
    HEADING_2 = 'heading-2',
    /** Apply heading level 3 to the current block. */
    HEADING_3 = 'heading-3',
    /** Generic heading command (cycles through heading levels). */
    HEADING = 'heading',
    /** Toggle inline code formatting on the selection. */
    CODE_INLINE = 'code-inline',
    /** Strip all formatting from the selection. */
    CLEAR_FORMAT = 'clear-format'
}

/**
 * Where the rich-text toolbar is rendered relative to the editable
 * surface. `FLOATING` pins it to the viewport via `position: sticky`
 * inside the Field shell so it stays visible while the surface scrolls.
 */
export enum TEXTAREA_TOOLBAR_POSITION {
    /** Toolbar appears above the editable surface. */
    TOP = 'top',
    /** Toolbar appears below the editable surface. */
    BOTTOM = 'bottom',
    /** Toolbar is sticky inside the Field shell — stays visible while the editable surface scrolls. */
    FLOATING = 'floating'
}

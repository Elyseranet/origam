export enum LINES {
    /** Display only one line of text per item. */
    ONE = 'one',
    /** Display up to two lines of text per item. */
    TWO = 'two',
    /** Display up to three lines of text per item. */
    THREE = 'three'
}

/*********************************************************
 * LIST_ROLE
 *
 * @description
 * The two ARIA roles `<OrigamList>` can legitimately carry. `listbox`
 * is a SELECTION widget — it promises `option` children carrying
 * `aria-selected`, and a screen reader announces it as such. A
 * navigation list, a list of subheaders and dividers, or a menu's item
 * list is none of that, so it announces `list` instead.
 * @description
 * See `LIST_ITEM_ROLE` for the matching row roles: the pair is chosen
 * once, by the list, and published to its rows — the container and its
 * rows can never disagree.
 ********************************************************/
export enum LIST_ROLE {
    /** Plain list. */
    LIST = 'list',
    /** Selection list. */
    LISTBOX = 'listbox',
    /** Group of related rows. */
    GROUP = 'group'
}

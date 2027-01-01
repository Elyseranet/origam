export enum DATATABLE_SELECT_STRATEGY {
    /** Only one row can be selected at a time. */
    SINGLE = 'single',
    /** The header checkbox toggles all rows on the current page. */
    PAGE = 'page',
    /** The header checkbox toggles all rows across every page. */
    ALL = 'all'
}

/*********************************************************
 * DATATABLE_SKELETON_CELL
 *
 * @description
 * Silhouette a placeholder cell draws, derived from the COLUMN it belongs
 * to (the table has no column "type"; its descriptor only carries `align`
 * and the reserved `data-table-select` / `data-table-expand` keys).
 * `text` is a bar from the start edge, `end` a shorter bar flush with the
 * end edge (numbers, amounts), `control` a small square (checkbox,
 * expand chevron).
 ********************************************************/
export enum DATATABLE_SKELETON_CELL {
    /** Bar from the start edge. */
    TEXT = 'text',
    /** Shorter bar against the end edge, for numbers and amounts. */
    END = 'end',
    /** Small square, for a checkbox or an expand chevron. */
    CONTROL = 'control'
}

/*********************************************************
 * FILE_FIELD_DISPLAY
 *
 * @description
 * How `<OrigamFileField>` shows the selected files: as a list, as chips or as
 * a counter.
 ********************************************************/
export enum FILE_FIELD_DISPLAY {
    /** One line per file. */
    LIST = 'list',
    /** One chip per file. */
    CHIPS = 'chips',
    /** Number of selected files. */
    COUNTER = 'counter'
}

/*********************************************************
 * FILE_FIELD_DISPLAY
 *
 * @description
 * How `<OrigamFileField>` shows the selected files: as a list, as chips or as
 * a counter.
 ********************************************************/
export enum FILE_FIELD_DISPLAY {
    /*********************************************************
     * LIST
     *
     * @description
     * One line per file.
     ********************************************************/
    LIST = 'list',
    /*********************************************************
     * CHIPS
     *
     * @description
     * One chip per file.
     ********************************************************/
    CHIPS = 'chips',
    /*********************************************************
     * COUNTER
     *
     * @description
     * Number of selected files.
     ********************************************************/
    COUNTER = 'counter'
}

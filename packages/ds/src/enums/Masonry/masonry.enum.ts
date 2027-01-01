/*********************************************************
 * MASONRY_ALIGN
 *
 * @description
 * Vertical alignment of the items of an `<OrigamMasonry>` column: top or
 * center. `center` uses the JavaScript layout instead of native CSS masonry.
 ********************************************************/
export enum MASONRY_ALIGN {
    /*********************************************************
     * TOP
     *
     * @description
     * Items start at the top of their column.
     ********************************************************/
    TOP = 'top',
    /*********************************************************
     * CENTER
     *
     * @description
     * Items centred in their column, with the JavaScript layout.
     ********************************************************/
    CENTER = 'center'
}

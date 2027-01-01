/*********************************************************
 * GRID_AUTO_FLOW
 *
 * @description
 * Values of CSS `grid-auto-flow` accepted by `<OrigamGrid>`.
 *
 * @remarks
 * CSS accepts more permutations (`row column dense`, …). An exotic
 * value can be passed through `:style`; `grid-auto-flow` is not
 * validated again.
 ********************************************************/
export enum GRID_AUTO_FLOW {
    /** Fills row by row. */
    ROW = 'row',
    /** Fills column by column. */
    COLUMN = 'column',
    /** Fills row by row and backfills holes. */
    ROW_DENSE = 'row dense',
    /** Fills column by column and backfills holes. */
    COLUMN_DENSE = 'column dense'
}

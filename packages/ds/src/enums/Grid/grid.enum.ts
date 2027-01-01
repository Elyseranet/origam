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
    ROW = 'row',
    COLUMN = 'column',
    ROW_DENSE = 'row dense',
    COLUMN_DENSE = 'column dense'
}

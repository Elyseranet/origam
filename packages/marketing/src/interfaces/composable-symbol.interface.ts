import type { IComposableSymbol } from './composables-catalog.interface'

/** One section of a composable page: an exported symbol of the file other than its primary `use…` function (#602). */
export interface IComposableSymbolProps {
    symbol: IComposableSymbol
}

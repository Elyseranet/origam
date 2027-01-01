import type { ICommand } from '../../interfaces/CommandPalette/command.interface'
import OrigamCommandPalette from '../../components/CommandPalette/OrigamCommandPalette.vue'

/*********************************************************
 * TOrigamCommandPalette
 *
 * @description
 * Instance type of `<OrigamCommandPalette>`, for typing a template ref.
 ********************************************************/
export type TOrigamCommandPalette = InstanceType<typeof OrigamCommandPalette>

/**
 * A normalised hotkey combination — array of canonical key tokens
 * accepted by `useHotkey` (e.g. `['meta', 'k']`).
 */
export type TCommandPaletteHotkeyCombination = ReadonlyArray<string>

/*********************************************************
 * TCommandPaletteFilterFn
 *
 * @description
 * Custom filter of the command palette: receives the commands and the raw
 * query, returns the commands to show, in display order.
 ********************************************************/
export type TCommandPaletteFilterFn = (commands: ReadonlyArray<ICommand>, query: string) => ReadonlyArray<ICommand>

/*********************************************************
 * TCommandPaletteFilter
 *
 * @description
 * Value of the `filter` prop: `true` for the built-in fuzzy match, `false` to
 * show `commands` as provided, or your own filter function.
 ********************************************************/
export type TCommandPaletteFilter =
    /*********************************************************
     * boolean
     *
     * @description
     * true uses the built-in fuzzy filter; false shows the commands as given.
     ********************************************************/
    boolean |
    /*********************************************************
     * TCommandPaletteFilterFn
     *
     * @description
     * Custom function that returns the commands to show.
     ********************************************************/
    TCommandPaletteFilterFn

import type { ICommand } from './command.interface'
import type { TCommandPaletteFilter } from '../../types/CommandPalette/command-palette.type'
import type { IAttachProps } from '../Commons/attach.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { ITypographyProps } from '../Commons/typography.interface'
import type { TIcon } from '../../types/Icon/icon.type'

/**
 * A hotkey is either a single combination (`['meta', 'k']`) or an
 * array of alternatives — every entry being a list of normalised key
 * tokens compatible with `useHotkey` (e.g. `[['meta', 'k'], ['ctrl', 'k']]`).
 *
 * The component normalises a single-combination input (`['meta', 'k']`)
 * to the multi-combination shape (`[['meta', 'k']]`) before installing
 * the listeners so consumers can pass either form interchangeably.
 */
export type TCommandPaletteHotkey = ReadonlyArray<string> | ReadonlyArray<ReadonlyArray<string>>

export interface ICommandPaletteProps extends ICommonsComponentProps, Pick<ITypographyProps, 'fontSize'>, IAttachProps {
    /** v-model — whether the palette is open. */
    modelValue?: boolean
    /**
     * Global hotkey(s) that toggle the palette open. Defaults to
     * `[['meta', 'k'], ['ctrl', 'k']]` (⌘K / Ctrl+K). Pass `null`
     * to disable the global listener entirely.
     */
    hotkey?: TCommandPaletteHotkey | null
    /**
     * Static command list. When omitted, the palette renders commands
     * registered via the `useCommand()` global registry instead.
     */
    commands?: ReadonlyArray<ICommand>
    /*********************************************************
     * filter
     *
     * @description
     * How `commands` are filtered by the query. `true` (default): built-in fuzzy match
     * sorted by score. `false`: shown as given, for lists already filtered elsewhere.
     * A function `(commands, query)`: shows what it returns. Outside the default,
     * results are a flat list without highlighting while a query is typed.
     *
     * @remarks
     * With `false` or a function, `commands` is honoured even when empty (no
     * fallback to the `useCommand()` registry). A server or full-text engine
     * feeds it from the `query` event.
     ********************************************************/
    filter?: TCommandPaletteFilter
    /** Placeholder of the search input (already-translated string). */
    placeholder?: string
    /** Empty-state message when no command matches the query. */
    emptyText?: string
    /** Max height of the result list. Number → px. */
    maxHeight?: number | string
    /** Width of the palette dialog. Number → px. */
    width?: number | string
    /** Display a loader inside the result list (use during async fetches). */
    loading?: boolean
    /*********************************************************
     * searchIcon
     *
     * @description
     * Icon of the search field.
     ********************************************************/
    searchIcon?: TIcon
    /*********************************************************
     * loadingIcon
     *
     * @description
     * Icon shown while `loading`.
     ********************************************************/
    loadingIcon?: TIcon
    /** Close the palette automatically when a command is selected. */
    closeOnSelect?: boolean
    /** Close when the user presses Escape. */
    closeOnEscape?: boolean
    /** Close when the user clicks the backdrop. */
    closeOnBackdrop?: boolean
}

export interface ICommandPaletteEmits {
    /*********************************************************
     * update:modelValue
     *
     * @description
     * The palette was opened or closed.
     ********************************************************/
    (e: 'update:modelValue', value: boolean): void
    /*********************************************************
     * select
     *
     * @description
     * A command was chosen.
     ********************************************************/
    (e: 'select', command: ICommand): void
    /*********************************************************
     * query
     *
     * @description
     * Fired on every keystroke as the search query changes. Use for async command fetching.
     ********************************************************/
    (e: 'query', text: string): void
}

export interface ICommandPaletteSlotProps {
    command: ICommand
    isActive: boolean
}

export interface ICommandPaletteSlots {
    item?: (props: ICommandPaletteSlotProps) => any
    empty?: () => any
    /*********************************************************
     * search-icon
     *
     * @description
     * Replaces the icon of the search field.
     ********************************************************/
    'search-icon'?: () => any
    /*********************************************************
     * loading
     *
     * @description
     * Replaces the loading state.
     ********************************************************/
    loading?: () => any
    footer?: () => any
}

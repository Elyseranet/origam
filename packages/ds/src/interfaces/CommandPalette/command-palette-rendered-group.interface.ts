import type { ICommand, IFuzzyMatchResult } from './command.interface'

/**
 * Internal implementation detail of `<OrigamCommandPalette>`'s grouping
 * computation — NOT part of the component's public props/emits/slots
 * surface. Deliberately not re-exported from `src/interfaces/index.ts`:
 * nothing outside `OrigamCommandPalette.vue` consumes this shape.
 */
export interface IRenderedGroup {
    /** Heading of the group, or `null` for ungrouped commands. */
    label: string | null
    /** Matching commands of the group, with their scores. */
    items: ReadonlyArray<IFuzzyMatchResult<ICommand>>
}

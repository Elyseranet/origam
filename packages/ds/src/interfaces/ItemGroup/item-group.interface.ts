import type {
    ICommonsComponentEmits,
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type {
    IGroupProps,
    IGroupProvide
} from '../Commons/group.interface'

/**
 * Props for `<OrigamItemGroup>` — the renderless selection container.
 * Mirrors `IBtnToggleProps` minus the visual mixins (this group has
 * no chrome of its own).
 *
 * `tag` is explicitly redeclared here even though it lives on
 * `ITagProps`. Vue 3's `defineProps<I>()` doesn't always extract
 * inherited props from extends chains when the local interface body
 * is empty — leaving consumers with `[Vue warn]: Property "tag" was
 * accessed during render but is not defined on instance`. Shadowing
 * the same property locally forces the runtime prop registration.
 */
export interface IItemGroupProps extends ICommonsComponentProps, ITagProps, IGroupProps {
}

/** Emits fired by `<OrigamItemGroup>` — v-model on the active item set. */
export interface IItemGroupEmits extends ICommonsComponentEmits {}

/** Slot signatures for `<OrigamItemGroup>` — the raw `useGroup()`
 *  selection API, forwarded as-is (its `selected` field stays a `Ref`,
 *  unlike `OrigamItemGroupItem`'s own unwrapped `default` scope). */
export interface IItemGroupSlots {
    /*****************************************************
     * default
     *
     * @description
     * Content of the group; receives the selection helpers.
     ****************************************************/
    default?: (data: Pick<IGroupProvide, 'isSelected' | 'select' | 'next' | 'prev' | 'selected'>) => any
}

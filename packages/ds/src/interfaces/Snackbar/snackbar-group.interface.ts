import type { Ref } from 'vue'

import type { IAttachProps } from '../Commons/attach.interface'
import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type {
    ISnackbarGroupItem,
    ISnackbarGroupItemOptions
} from './snackbar-group-item.interface'
import type {
    TSnackbarGroupDirection,
    TSnackbarGroupLocation
} from '../../types/Snackbar/snackbar-group.type'

/**
 * Props for `<OrigamSnackbarGroup>` — a multi-toast container that
 * orchestrates a queue of `OrigamSnackbar` instances driven through
 * the `useSnackbarGroup({ id })` composable.
 *
 * The component itself owns NO local visual state — every notification
 * is added via `notify()` and removed via `dismiss()` or auto-timeout.
 * The component subscribes to its registered stack `id` and re-renders
 * when the underlying `items` ref changes.
 */
export interface ISnackbarGroupProps extends ICommonsComponentProps, ITagProps, IAttachProps {
    /**
     * Identifier of the stack this container renders. Pair with
     * `useSnackbarGroup({ id })` to spawn items into the same stack.
     * Multiple stacks can coexist (e.g. a global one + a per-region
     * one) — each one is keyed independently.
     *
     * @default 'default'
     */
    id?: string
    /**
     * Anchor location on the viewport. Drives both the absolute
     * positioning (top/bottom + left/right/center pinning) and the
     * `direction` default.
     *
     * @default 'bottom-right'
     */
    location?: TSnackbarGroupLocation
    /**
     * Maximum number of items rendered concurrently. When `notify()`
     * pushes a new item past `max`, the oldest item in the stack is
     * evicted FIFO (its `onDismiss` callback still fires).
     *
     * @default 5
     */
    max?: number
    /**
     * Default auto-dismiss timeout (ms) applied to items that do not
     * supply their own `duration`. Pass `0` to make all items sticky
     * by default. Registered into the shared stack store on mount (and
     * kept in sync reactively), so it applies to `notify()` calls from
     * ANY `useSnackbarGroup({ id })` instance targeting this stack —
     * not only calls that repeat `defaultDuration` as a composable
     * option.
     *
     * @default 5000
     */
    defaultDuration?: number
    /**
     * Gap between stacked items (CSS dimension — `'12px'`, `'1rem'`,
     * `8`, …).
     *
     * @default '12px'
     */
    spacing?: string | number
    /**
     * Stacking order. When unset, defaults to `'top-down'` for
     * `top-*` locations and `'bottom-up'` for `bottom-*` locations
     * — matching the natural reading direction of fresh items.
     */
    direction?: TSnackbarGroupDirection
}

/*********************************************************
 * ISnackbarGroupEmits
 *
 * @description
 * `<OrigamSnackbarGroup>` emits nothing of its own — dismiss/action
 * handling mutates the shared store directly (`useSnackbarGroupInternal`),
 * and the `onDismiss` / action `handler` callbacks come from the item
 * descriptor passed to `notify()`, not from an emit on this instance.
 ********************************************************/
export interface ISnackbarGroupEmits {}

/*********************************************************
 * ISnackbarGroupSlots
 *
 * @description
 * `<OrigamSnackbarGroup>` renders no `<slot>` — every visible item is
 * a data-driven `<OrigamSnackbarItem>` built from the store's queue.
 ********************************************************/
export interface ISnackbarGroupSlots {}

/*********************************************************
 * @description
 * One auto-dismiss countdown of a stack, pausable.
 *********************************************************/
export interface ISnackbarGroupTimer {
    /*********************************************************
     * handle
     *
     * @description
     * Browser timeout id, unset while the countdown is paused.
     ********************************************************/
    handle?: number
    /*********************************************************
     * remaining
     *
     * @description
     * Time left before dismissal, in ms.
     ********************************************************/
    remaining: number
    /*********************************************************
     * startedAt
     *
     * @description
     * Timestamp of the last start of the countdown.
     ********************************************************/
    startedAt: number
    /*********************************************************
     * expire
     *
     * @description
     * Called when the countdown ends.
     ********************************************************/
    expire: () => void
}

/*********************************************************
 * ISnackbarGroupState
 *
 * @description
 * Shared state of a snackbar stack, one per `id`.
 *
 * @remarks
 * Held in a module-level map, so every component or composable using the
 * same `id` shares it.
 ********************************************************/
export interface ISnackbarGroupState {
    /*********************************************************
     * items
     *
     * @description
     * Notifications currently in the stack.
     ********************************************************/
    items: Ref<Array<ISnackbarGroupItem>>
    /*********************************************************
     * timers
     *
     * @description
     * Auto-dismiss countdowns, by item id.
     ********************************************************/
    timers: Map<string, ISnackbarGroupTimer>
    /*********************************************************
     * isPaused
     *
     * @description
     * True while the pointer or the focus holds the stack (WCAG 2.2.1).
     ********************************************************/
    isPaused: boolean
    /*********************************************************
     * counter
     *
     * @description
     * Counter used to generate item ids.
     ********************************************************/
    counter: { current: number }
    /*********************************************************
     * defaultDuration
     *
     * @description
     * Duration (ms) for items without their own, set by the mounted
     * `<OrigamSnackbarGroup>`.
     *
     * @remarks
     * Registered by the component (`registerDefaultDuration`) so that
     * `notify()`, called from anywhere, honours it without each caller
     * repeating the option.
     ********************************************************/
    defaultDuration: Ref<number>
}

/** Options accepted by `useSnackbarGroup`. */
export interface IUseSnackbarGroupOptions {
    /*********************************************************
     * id
     *
     * @description
     * Identifier of the stack to address.
     ********************************************************/
    id?: string
    /**
     * Maximum number of items kept in the stack. When `notify` would
     * push past this number, the oldest item is evicted FIFO. When
     * undefined, the stack is unbounded (the rendering component
     * still caps the visible count via its `max` prop).
     */
    max?: number
    /**
     * Fallback `duration` applied to items that omit their own.
     * Defaults to `SNACKBAR_GROUP_DEFAULT_DURATION` (5 000 ms).
     */
    defaultDuration?: number
}

/**
 * Public API returned by `useSnackbarGroup`. The `items` ref is the
 * same reactive reference shared with the matching
 * `<OrigamSnackbarGroup id="…">` instance, so direct mutation outside
 * of `notify` / `dismiss` is discouraged.
 */
export interface IUseSnackbarGroupReturn {
    /*********************************************************
     * items
     *
     * @description
     * Notifications of the stack, read only.
     ********************************************************/
    items: Readonly<Ref<ReadonlyArray<ISnackbarGroupItem>>>
    /*********************************************************
     * notify
     *
     * @description
     * Adds a notification and returns its id.
     ********************************************************/
    notify: (opts: ISnackbarGroupItemOptions) => string
    /*********************************************************
     * dismiss
     *
     * @description
     * Removes a notification by id.
     ********************************************************/
    dismiss: (itemId: string) => void
    /*********************************************************
     * dismissAll
     *
     * @description
     * Removes every notification of the stack.
     ********************************************************/
    dismissAll: () => void
}

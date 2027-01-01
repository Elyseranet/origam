import type { IColorProps } from './color.interface'
import type {
    ICommonsComponentProps,
    ITagProps
} from './commons.interface'
import type {
    TControlLoadingValue,
    TLoaderConfig,
    TLoaderKind,
    TLoadingValue
} from '../../types/Commons/loader.type'

/*********************************************************
 * ILoaderProps / IResolvedLoader
 *
 * @description
 * Genuinely transverse — `extends ILoaderProps` by ExpansionPanel
 * (x3: Panel, Panels, Content), Card, Field, Btn, Switch, and
 * DataTable (Headers, Rows). `IResolvedLoader` is the `useLoader`
 * composable's return shape, consumed the same way.
 *
 * @description
 * `ILoaderSlots` (the actual `<OrigamLoader>` slot surface, single
 * consumer) moved out to `interfaces/Loader/loader.interface.ts`
 * under issue #364 — it was the one symbol in this file that was NOT
 * transverse.
 ********************************************************/
export interface ILoaderProps extends ICommonsComponentProps, ITagProps, IColorProps {
    /*********************************************************
     * loading
     *
     * @description
     * Shows a loading state: `true` for an indeterminate one, a number from 0 to 100
     * for progress, or an object choosing the `type` (line, circular or skeleton) and
     * its props.
     ********************************************************/
    loading?: TLoadingValue
    /*********************************************************
     * loadingText
     *
     * @description
     * Accessible label of the loading indicator.
     ********************************************************/
    loadingText?: string
}

/*********************************************************
 * IControlLoaderProps
 *
 * @description
 * `ILoaderProps` for a CONTROL (`OrigamBtn`, `OrigamSwitch`, `OrigamField`
 * and its derivatives): same surface, but `loading` refuses
 * `{ type: 'skeleton' }` - an action in flight never replaces the control
 * (see `TControlLoaderConfig`).
 ********************************************************/
export interface IControlLoaderProps extends Omit<ILoaderProps, 'loading'> {
    /*********************************************************
     * loading
     *
     * @description
     * Shows a loading state: `true`, a progress number from 0 to 100, or an object
     * choosing a line or circular loader and its props.
     ********************************************************/
    loading?: TControlLoadingValue
}

/**
 * Resolved loader state — what each consumer component reads to decide
 * which renderer to mount and with which props.
 *
 * @remarks
 * `overrides` is intentionally typed as `Omit<TLoaderConfig, 'type'>`. After
 * the discriminant `type` is destructured at runtime, TypeScript can no
 * longer narrow the union. Consumer components must access optional fields
 * defensively (e.g. `(overrides as { modelValue?: number }).modelValue`).
 */
export interface IResolvedLoader {
    /** Whether ANY loading state is active. */
    isActive: boolean
    /** Which renderer to use ('line' / 'circular' / 'skeleton'). */
    kind: TLoaderKind
    /** Determinate progress value (0..100) when the user passed a number; else undefined. */
    modelValue: number | undefined
    /** Indeterminate when `true`, determinate when a number was passed. */
    indeterminate: boolean
    /** Per-kind override props the consumer should v-bind on the renderer. */
    overrides: Omit<TLoaderConfig, 'type'>
}

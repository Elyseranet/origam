import { LOADER_KIND } from '../../enums/Commons/loader.enum'

import type { IProgressCircularProps } from '../../interfaces/Progress/progress-circular.interface'
import type { IProgressLinearProps } from '../../interfaces/Progress/progress-linear.interface'
import type { ISkeletonProps } from '../../interfaces/Skeleton/skeleton.interface'

/*********************************************************
 * TLoaderKind
 *
 * @description
 * Loader rendered while loading: line, circular or skeleton.
 ********************************************************/
export type TLoaderKind = `${LOADER_KIND}`

/*********************************************************
 * TLoaderConfig
 *
 * @description
 * Loader configuration: its `type` plus the props of the matching loader
 * component.
 *
 * @remarks
 * `useLoader` strips the `type` discriminant, so downstream code gets a
 * union TypeScript cannot narrow: read optional fields such as `modelValue`
 * defensively.
 * @value { type: "line"; } & Partial<IProgressLinearProps> :: Linear progress bar, with its props.
 * @value { type: "circular"; } & Partial<IProgressCircularProps> :: Circular spinner, with its props.
 * @value { type: "skeleton"; } & Partial<ISkeletonProps> :: Skeleton placeholder, with its props.
 ********************************************************/
export type TLoaderConfig =
    | ({ type: `${LOADER_KIND.LINE}` } & Partial<IProgressLinearProps>)
    | ({ type: `${LOADER_KIND.CIRCULAR}` } & Partial<IProgressCircularProps>)
    | ({ type: `${LOADER_KIND.SKELETON}` } & Partial<ISkeletonProps>)

/**
 * The full `loading` prop value accepted by every consumer component.
 *
 * | Input value                                    | Meaning                                                              |
 * |------------------------------------------------|----------------------------------------------------------------------|
 * | `false` / `undefined`                          | Not loading.                                                         |
 * | `true`                                         | Loading with the component's preferred kind, indeterminate.          |
 * | `42` (number, 0..100)                          | Loading with the component's preferred kind, determinate at 42 %.    |
 * | `{ type: 'line' \| 'circular' \| 'skeleton', … }` | Loading with explicit kind override and per-instance prop overrides. |
 * @value { type: "line"; } & Partial<IProgressLinearProps> :: Linear progress bar, with its props.
 * @value { type: "circular"; } & Partial<IProgressCircularProps> :: Circular spinner, with its props.
 * @value { type: "skeleton"; } & Partial<ISkeletonProps> :: Skeleton placeholder, with its props.
 */
export type TLoadingValue =
    /*********************************************************
     * boolean
     *
     * @description
     * Turns the loading state on or off.
     ********************************************************/
    boolean |
    /*********************************************************
     * number
     *
     * @description
     * A numeric loading value.
     ********************************************************/
    number | TLoaderConfig

/*********************************************************
 * TControlLoaderConfig
 *
 * @description
 * Loader configuration of a control (button, switch, field): line or circular.
 * Controls stay rendered while loading, so `skeleton` is not accepted.
 * @value { type: "line"; } & Partial<IProgressLinearProps> :: Linear progress bar, with its props.
 * @value { type: "circular"; } & Partial<IProgressCircularProps> :: Circular spinner, with its props.
 ********************************************************/
export type TControlLoaderConfig = Exclude<TLoaderConfig, { type: `${LOADER_KIND.SKELETON}` }>

/*********************************************************
 * TControlLoadingValue
 *
 * @description
 * Value of the `loading` prop of a control: a boolean, a progress number or a
 * loader configuration.
 * @value { type: "line"; } & Partial<IProgressLinearProps> :: Linear progress bar, with its props.
 * @value { type: "circular"; } & Partial<IProgressCircularProps> :: Circular spinner, with its props.
 ********************************************************/
export type TControlLoadingValue =
    /*********************************************************
     * boolean
     *
     * @description
     * Turns the loading state on or off.
     ********************************************************/
    boolean |
    /*********************************************************
     * number
     *
     * @description
     * A numeric loading value.
     ********************************************************/
    number | TControlLoaderConfig

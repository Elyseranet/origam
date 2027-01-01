import type { IBorderProps } from './border.interface'
import type { IElevationProps } from './elevation.interface'
import type { IMarginProps } from './margin.interface'
import type { IOpacityProps } from './opacity.interface'
import type { IPaddingProps } from './padding.interface'
import type { IRoundedProps } from './rounded.interface'

import type { TColor } from '../../types/Commons/color.type'

import type { ComputedRef, Ref } from 'vue'

/*********************************************************
 * IStateEffectOptions
 *
 * @description
 * Component-level switches of `useStateEffect`: removing the shadow (`flat`), letting
 * explicit colours win over `status`, and treating some values as coming from a
 * variant preset.
 ********************************************************/
export interface IStateEffectOptions {
    /*********************************************************
     * flat
     *
     * @description
     * Removes the elevation shadow while true.
     ********************************************************/
    flat?: Ref<boolean> | ComputedRef<boolean>
    /*********************************************************
     * statusForcesIntent
     *
     * @description
     * `false` lets the component draw its own status surface and lets an explicit
     * `color` or `bgColor` win. Default `true`.
     ********************************************************/
    statusForcesIntent?: boolean
    /*********************************************************
     * isPreset
     *
     * @description
     * Tells whether a prop value comes from a variant preset, in which case it does
     * not darken on hover and gives way to explicit colours.
     ********************************************************/
    isPreset?: (key: string) => boolean
}

/**
 * Shared shape for state-aware visual overrides (`hover`, `active`).
 *
 * When the consumer passes an OBJECT to the `hover` or `active` prop,
 * its keys override the corresponding resting props ONLY while the
 * state is engaged:
 *
 *     <OrigamCard
 *         bgColor="primary"
 *         :hover="{ bgColor: 'success', border: 'thick', rounded: 'lg' }"
 *     />
 *
 * Resting → bgColor primary, no border, default rounded.
 * On hover → bgColor success, thick border, large rounded.
 *
 * Each axis maps to the property the existing per-axis composable
 * (`useBorder`, `useRounded`, `useElevation`, `usePadding`, `useMargin`,
 * `useColor`) already consumes. `useStateEffect` swaps these inputs
 * reactively per state via `computed`.
 *
 * NOTE: `enabled` exists for the "force-the-state-on AND override
 * styles" case — e.g. a controlled `hover` toggled by parent state
 * that still wants its own colour palette:
 *
 *     <X :hover="{ enabled: forceHover, bgColor: 'success' }" />
 *
 * For the pure force-on case without overrides, pass `hover` as a
 * plain `true` boolean.
 */
export interface IStateEffectConfig {
    /** Force the state on regardless of mouse / pointer events. */
    enabled?: boolean
    /** Foreground (text / icon) colour override while the state is engaged. */
    color?: TColor
    /** Surface background colour override. */
    bgColor?: TColor
    /** Border width / style / direction override. */
    border?: IBorderProps['border']
    /*********************************************************
     * borderColor
     *
     * @description
     * Border colour applied in this state.
     ********************************************************/
    borderColor?: IBorderProps['borderColor']
    /** Corner radius override. */
    rounded?: IRoundedProps['rounded']
    /** Box-shadow elevation override. */
    elevation?: IElevationProps['elevation']
    /** Padding scalar override (paddingTop/Block/Inline NOT supported in state overrides — keep it simple). */
    padding?: IPaddingProps['padding']
    /** Margin scalar override. */
    margin?: IMarginProps['margin']
    /** Gap (flex/grid) override. Components that expose a `gap` prop pick it up. */
    gap?: boolean | number | string
    /*********************************************************
     * opacity
     *
     * @description
     * Opacity applied in this state.
     ********************************************************/
    opacity?: IOpacityProps['opacity']
}

/**
 * Hover-state configuration. Same shape as the generic state config —
 * the alias exists so consumer code reads as `IHoverState` (clearer
 * intent than the bare `IStateEffectConfig`).
 */
export type IHoverState = IStateEffectConfig

/**
 * Active-state configuration. Same shape as `IHoverState`.
 */
export type IActiveState = IStateEffectConfig

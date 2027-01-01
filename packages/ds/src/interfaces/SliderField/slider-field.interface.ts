import type { IAdjacentSlots } from '../Commons/adjacent.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type { IColorProps } from '../Commons/color.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps
} from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IDirectionProps } from '../Commons/direction.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type {
    IFocusEmits,
    IFocusProps
} from '../Commons/focus.interface'
import type { IInputProps } from '../Input/input.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type {
    ISliderFieldTrackProps,
    ISliderFieldTrackSlots
} from './slider-field-track.interface'

import type {
    TAlways,
    TSliderFieldValue,
    TSliderFieldType
} from '../../types/SliderField/slider-field.type'
import type { TSize } from '../../types/Commons/size.type'

export interface ISliderFieldProps extends ICommonsComponentProps, IDensityProps, IColorProps, IInputProps, IFocusProps, IPaddingProps, IMarginProps, IBorderProps, IRoundedProps, IElevationProps, IDirectionProps {
    disabled?: boolean
    /*********************************************************
     * required
     *
     * @description
     * Marks the field as required.
     ********************************************************/
    required?: boolean
    label?: string
    error?: boolean
    readonly?: boolean
    max?: number | string
    min?: number | string
    step?: number | string
    /**
     * Visual props forwarded to the track sub-component (rail / fill / ticks).
     * Color / size / rounded only — pointer math is owned by the native
     * `<input type="range">`.
     */
    trackProps?: ISliderFieldTrackProps
    reverse?: boolean
    modelValue?: TSliderFieldValue
    range?: boolean

    showTicks?: TAlways
    /*********************************************************
     * ticks
     *
     * @description
     * Tick positions: an array of values, or an object mapping values to labels.
     * Unset, one tick per `step`.
     ********************************************************/
    ticks?: Array<number> | Record<string, string>
    /*********************************************************
     * tickSize
     *
     * @description
     * Diameter of the tick dots in px. Non-numeric values fall back to 2.
     ********************************************************/
    tickSize?: TSize | number
    /**
     * Compact "inset" style — the draggable thumb sits **inside** the
     * track (smaller, no overflow). Mirrors `OrigamSwitch`'s `inset`
     * flag. Useful in tight contexts like a volume tooltip or a compact
     * form row.
     *
     * @default false
     */
    inset?: boolean

    /**
     * Kind of slider: a structural discriminant (ADR-005, family B) that picks
     * the rendering path, not a props preset.
     *
     * - `'field'`  → default, wraps the slider in `<origam-input>` chrome
     *               (label, messages, prepend/append). Use for form-grade
     *               sliders (e.g. settings panels, ColorPicker HSL slider).
     * - `'timer'`  → bare wrapper without `<origam-input>`. Hairline rail
     *               (2 px at rest, 4 px on hover/focus), thumb hidden
     *               until hover/focus/scrub. Use for media-scrubber-style
     *               UI (video timeline, volume slider).
     * - `'audio'`  → same as `timer`, plus a waveform background painted
     *               from `peaks`. Use for `OrigamAudio` waveform scrubbing.
     *
     * @default 'field'
     */
    type?: TSliderFieldType

    /**
     * Secondary fill rendered from `min` to `buffered`, layered behind
     * the active fill at reduced opacity. Mirrors a video player's
     * "loaded ranges" indicator. Has no effect when undefined.
     */
    buffered?: number

    /**
     * Hide the thumb at rest and only reveal it on container `:hover`,
     * `:focus-within`, or during a drag. CSS-only — no JS state.
     *
     * For `type='timer'` and `type='audio'`, this is effectively
     * always on (forced via the type's class). For `type='field'`,
     * the consumer must opt in explicitly.
     *
     * @default false
     */
    showThumbOnHoverOnly?: boolean

    /**
     * Render a small floating tooltip above the rail showing the value
     * under the cursor. The cursor X position is forwarded as a CSS
     * variable updated in a single RAF-throttled `pointermove` handler.
     *
     * @default false
     */
    showHoverTooltip?: boolean

    /**
     * Formatter applied to the hover tooltip text. Receives the value
     * under the cursor (clamped to `[min, max]`).
     *
     * @default (value: number) => String(value)
     */
    formatHoverTooltip?: (value: number) => string

    /**
     * Waveform peaks in the range `[0, 1]`. When set with
     * `type='audio'`, peaks are painted as vertical bars BEHIND the
     * track via inline SVG: bars left of the thumb use the active color,
     * bars right use a 35 %-mixed fade. No effect for other types.
     */
    peaks?: ReadonlyArray<number>
}

/** Emits fired by `<OrigamSliderField>` — v-model + focus + drag lifecycle
 *  (`start` fires on pointerdown of a thumb, `end` on pointerup). */
export interface ISliderFieldEmits extends ICommonsComponentEmits, IFocusEmits {
    /*********************************************************
     * start
     *
     * @description
     * Fired on pointerdown of a thumb (drag start).
     ********************************************************/
    (e: 'start', value: TSliderFieldValue): void
    /*********************************************************
     * end
     *
     * @description
     * Fired on pointerup (drag end).
     ********************************************************/
    (e: 'end', value: TSliderFieldValue): void
}

/**
 * Slot signatures for `<OrigamSliderField>`. `prepend` / `append` are
 * unscoped ("field" type only — `hasPrepend`/`slots.append` gate
 * them). `default` is scoped when the field type renders, `label`
 * is unscoped, `item` forwards straight through to the nested
 * `<OrigamSliderFieldTrack>`'s own `item` slot.
 */
export interface ISliderFieldSlots extends IAdjacentSlots {
    /*********************************************************
     * default
     *
     * @description
     * Content of the input in the `field` type; receives its id and state.
     ********************************************************/
    default?: (data: { id: string, messagesId: string, isDisabled: boolean, isReadonly: boolean, isValid: boolean | undefined }) => any
    /*********************************************************
     * label
     *
     * @description
     * Replaces the label.
     ********************************************************/
    label?: () => any
    /*********************************************************
     * item
     *
     * @description
     * Replaces the rendering of each tick; receives `tick` and `index`.
     ********************************************************/
    item?: ISliderFieldTrackSlots['item']
    /*********************************************************
     * details
     *
     * @description
     * Replaces the details area under the slider.
     ********************************************************/
    details?: (props: any) => any
    /*********************************************************
     * messages
     *
     * @description
     * Replaces the list of validation and hint messages.
     ********************************************************/
    messages?: (data: { hasMessages: boolean, messages: Array<string> | Record<string, string> }) => any
    /*********************************************************
     * message
     *
     * @description
     * Replaces the rendering of each message.
     ********************************************************/
    message?: (data: { message: any }) => any
}

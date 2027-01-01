import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    ICommonsComponentProps,
    ICommonsComponentSlots
} from '../Commons/commons.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

import type { TColor } from '../../types/Commons/color.type'

/*********************************************************
 * ISwitchTrackProps
 *
 * @description
 * Props for `<OrigamSwitchTrack>` — the rounded "rail" sitting behind the
 * Switch thumb. The track owns its own visual surface (background, border,
 * inset variant, error state, rounded/elevation identity) and exposes slots
 * for content shown on the `true` (left) and `false` (right) sides of the
 * rail.
 *
 * @description
 * Color contract — strict channel separation:
 *  • `bgColor` paints the rail (the box behind the thumb).
 *  • `color`   is the foreground intent inherited from the parent
 *              SelectionControl (it paints the thumb via `currentColor`,
 *              not the track) — exposed here so the slot content can
 *              react to it (e.g. an icon inside `track.true`).
 *
 * @description
 * `border` / `rounded` / `elevation` (props-first, lot 4 theming fix):
 * previously declared on `ISwitchProps` (inherited from the Commons
 * interfaces) but never consumed anywhere — `OrigamSwitch.vue` accepted
 * the props without a TS error yet silently dropped them, and the track
 * (the actual visible rail) didn't even have them in its own interface.
 * A theme could set `'origam-switch': { border: true, rounded: 'lg' }`
 * and nothing would render differently. Declared here now because the
 * track is the element that owns the visual surface these props target —
 * `OrigamSwitch` forwards its own values down via `filterProps`.
 ********************************************************/
export interface ISwitchTrackProps extends ICommonsComponentProps, IColorProps, IBgColorProps, IBorderProps, IRoundedProps, IElevationProps {
    /** Whether the switch is currently ON. Drives the `--dirty` modifier. */
    modelValue?: boolean
    /** Validation state forwarded from the surrounding `<OrigamInput>`. */
    isValid?: boolean | null
    /** Disabled state — applies the muted token + cursor. */
    disabled?: boolean
    /** Readonly state — keeps appearance interactive but blocks input. */
    readonly?: boolean
    /**
     * Error state — overrides the rail with the danger token. Same type
     * as the Commons `IValidationProps.error` (`string | boolean` — a
     * string is an error message, truthy either way) so a parent
     * forwarding its own validation surface (OrigamSwitch) stays
     * type-compatible. Consumed by truthiness only.
     */
    error?: string | boolean
    /** Inset (Material) variant — taller, fully-rounded rail. */
    inset?: boolean
}

/*********************************************************
 * ISwitchTrackEmits
 *
 * @description
 * ⛔ Does NOT extend `ICommonsComponentEmits` (LOT 3, unemitted-declarations
 * guard). That interface only declares `update:modelValue`, which this
 * component cannot emit: `modelValue` is a plain, read-only display prop
 * here — `props.modelValue: boolean`, driving the `--dirty` CSS modifier —
 * there is no `useVModel` call, no `modelValue.value =` write, nothing.
 * The track only ever forwards a raw `click` upward; `OrigamSwitch` decides
 * whether that toggles the real `modelValue` it owns (`v-model="model"` on
 * `<origam-selection-control>`, several layers above). Same reasoning as
 * `ICheckboxBtnEmits` for `update:focused` — dead surface, not an
 * observable break: a consumer binding `@update:model-value` on
 * `<origam-switch-track>` directly received nothing before and receives
 * nothing after; the listener now flows through `$attrs` instead of being
 * swallowed by a declaration that lied about firing it.
 ********************************************************/
export interface ISwitchTrackEmits {
    /*********************************************************
     * click
     *
     * @description
     * The element was clicked.
     ********************************************************/
    (e: 'click', domEvent: MouseEvent): void
}

/*********************************************************
 * ISwitchTrackSlotsProps
 *
 * @description
 * Slot payload — `model` and `isValid` are forwarded so the consumer can
 * render contextual content (a checkmark on ON, an `x` on OFF, …).
 *
 * @description
 * ⛔ `color` is part of the payload AT RUNTIME (`slotProps` in
 * `OrigamSwitchTrack.vue` spreads `color: props.color`) but was missing
 * from this type, so a TypeScript consumer destructuring
 * `#track.true="{ color }"` got an error on a value that is genuinely
 * there. Declared here to close the gap — the track still does NOT paint
 * with it (the foreground channel lives on the surrounding
 * SelectionControl, see the note on `ISwitchTrackProps`); it is forwarded
 * precisely so slot content can react to it.
 ********************************************************/
export interface ISwitchTrackSlotsProps {
    /*********************************************************
     * color
     *
     * @description
     * Color of the thumb and track.
     ********************************************************/
    color?: TColor
    model: boolean
    isValid: boolean | null
}

export interface ISwitchTrackSlots extends ICommonsComponentSlots {
    /*********************************************************
     * track.true
     *
     * @description
     * Content of the track for the on state.
     ********************************************************/
    'track.true'?: (props: ISwitchTrackSlotsProps) => any
    /*********************************************************
     * track.false
     *
     * @description
     * Content of the track for the off state.
     ********************************************************/
    'track.false'?: (props: ISwitchTrackSlotsProps) => any
    /**
     * Free-form overlay rendered inside the track AFTER the
     * `track.true` / `track.false` half-labels. Used by `OrigamSwitch`
     * to host a linear progress bar when `loading={ type: 'line' }`,
     * but consumers can put any absolute-positioned decoration here
     * (gradient sweep, sparkles, …) without subclassing the track.
     */
    overlay?: (props: ISwitchTrackSlotsProps) => any
}

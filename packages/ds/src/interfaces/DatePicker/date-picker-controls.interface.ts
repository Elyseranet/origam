import type { IActiveState } from '../Commons/state-effect.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'

import type { TDateMode } from '../../types/DatePicker/date-picker.type'
import type { TIcon } from '../../types/Icon/icon.type'

/*********************************************************
 * IDatePickerControlsProps
 *
 * @description
 * Props of `<OrigamDatePickerControls>`, the month and year toolbar of the date picker.
 ********************************************************/
export interface IDatePickerControlsProps extends ICommonsComponentProps {
    /**
     * Highlighted item(s) in the controls toolbar. Widened to include
     * `boolean | IActiveState` so that IDatePickerProps can extend both this
     * interface and IPickerProps (which via ISheetProps → IActiveProps declares
     * `active?: boolean | IActiveState`) without TS2320.
     */
    active?: string | Array<string> | boolean | IActiveState
    /** Disables the controls. */
    disabled?: boolean
    /** Disables the month button. */
    disabledMonth?: boolean
    /** Disables the year button. */
    disabledYear?: boolean
    /** Disables the next button. */
    disabledNext?: boolean
    /** Disables the previous button. */
    disabledPrev?: boolean
    /** Icon of the next button. */
    nextIcon?: TIcon
    /** Icon of the previous button. */
    prevIcon?: TIcon
    /** Icon of the button that switches the view. */
    modeIcon?: TIcon
    /** Text of the month button. */
    text?: string,
    /** Text of the year button. */
    yearText?: string,
    /** View currently shown. */
    viewMode?: TDateMode
}

/** Emits fired by `<OrigamDatePickerControls>` — clicks on the four
 *  toolbar buttons (year / month / prev / next). The month button
 *  carries the `text` label and the year button the `yearText` label;
 *  a click on either fires `click:month` / `click:year`.
 *  `event` is optional: the click handlers call `emits('click:prev')`
 *  etc. without forwarding the originating MouseEvent. */
export interface IDatePickerControlsEmits {
    /** Fired when the mode-toggle button is clicked to switch to year view. */
    (e: 'click:year', domEvent?: MouseEvent): void
    /** Fired when the month label button is clicked. */
    (e: 'click:month', domEvent?: MouseEvent): void
    /** Fired when the previous navigation button is clicked. */
    (e: 'click:prev', domEvent?: MouseEvent): void
    /** Fired when the next navigation button is clicked. */
    (e: 'click:next', domEvent?: MouseEvent): void
}

/*********************************************************
 * IDatePickerControlsSlots
 *
 * @description
 * `<OrigamDatePickerControls>` renders its own fixed toolbar (month
 * label, mode toggle, prev/next buttons) — no `<slot>` in its template.
 ********************************************************/
export interface IDatePickerControlsSlots {}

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
    /*********************************************************
     * disabled
     *
     * @description
     * Disables the controls.
     ********************************************************/
    disabled?: boolean
    /*********************************************************
     * disabledMonth
     *
     * @description
     * Disables the month button.
     ********************************************************/
    disabledMonth?: boolean
    /*********************************************************
     * disabledYear
     *
     * @description
     * Disables the year button.
     ********************************************************/
    disabledYear?: boolean
    /*********************************************************
     * disabledNext
     *
     * @description
     * Disables the next button.
     ********************************************************/
    disabledNext?: boolean
    /*********************************************************
     * disabledPrev
     *
     * @description
     * Disables the previous button.
     ********************************************************/
    disabledPrev?: boolean
    /*********************************************************
     * nextIcon
     *
     * @description
     * Icon of the next button.
     ********************************************************/
    nextIcon?: TIcon
    /*********************************************************
     * prevIcon
     *
     * @description
     * Icon of the previous button.
     ********************************************************/
    prevIcon?: TIcon
    /*********************************************************
     * modeIcon
     *
     * @description
     * Icon of the button that switches the view.
     ********************************************************/
    modeIcon?: TIcon
    /*********************************************************
     * text
     *
     * @description
     * Text of the month button.
     ********************************************************/
    text?: string,
    /*********************************************************
     * yearText
     *
     * @description
     * Text of the year button.
     ********************************************************/
    yearText?: string,
    /*********************************************************
     * viewMode
     *
     * @description
     * View currently shown.
     ********************************************************/
    viewMode?: TDateMode
}

/** Emits fired by `<OrigamDatePickerControls>` — clicks on the four
 *  toolbar buttons (year / month / prev / next). The month button
 *  carries the `text` label and the year button the `yearText` label;
 *  a click on either fires `click:month` / `click:year`.
 *  `event` is optional: the click handlers call `emits('click:prev')`
 *  etc. without forwarding the originating MouseEvent. */
export interface IDatePickerControlsEmits {
    /*********************************************************
     * click:year
     *
     * @description
     * Fired when the mode-toggle button is clicked to switch to year view.
     ********************************************************/
    (e: 'click:year', domEvent?: MouseEvent): void
    /*********************************************************
     * click:month
     *
     * @description
     * Fired when the month label button is clicked.
     ********************************************************/
    (e: 'click:month', domEvent?: MouseEvent): void
    /*********************************************************
     * click:prev
     *
     * @description
     * Fired when the previous navigation button is clicked.
     ********************************************************/
    (e: 'click:prev', domEvent?: MouseEvent): void
    /*********************************************************
     * click:next
     *
     * @description
     * Fired when the next navigation button is clicked.
     ********************************************************/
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

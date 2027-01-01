import type { IBgColorProps } from '../Commons/color.interface'
import type { IPickerTitleProps } from './picker-title.interface'
import type { ISheetProps } from '../Sheet/sheet.interface'

export interface IPickerProps extends ISheetProps, IBgColorProps, IPickerTitleProps {
    /*********************************************************
     * landscape
     *
     * @description
     * Uses the landscape layout.
     ********************************************************/
    landscape?: boolean
    /*********************************************************
     * hideHeader
     *
     * @description
     * Hides the whole header area, title included.
     ********************************************************/
    hideHeader?: boolean
}

/** Slot signatures for `<OrigamPicker>`. */
export interface IPickerSlots {
    /*********************************************************
     * title
     *
     * @description
     * Replaces the default title; rendered when `title` or this slot is
     * provided.
     ********************************************************/
    title?: () => any
    /*********************************************************
     * header
     *
     * @description
     * Extra content under the title.
     ********************************************************/
    header?: () => any
    /*********************************************************
     * default
     *
     * @description
     * Body of the picker.
     ********************************************************/
    default?: () => any
    /*********************************************************
     * actions
     *
     * @description
     * Action area below the body.
     ********************************************************/
    actions?: () => any
}

/*********************************************************
 * IPickerEmits
 *
 * @description
 * `<OrigamPicker>` is a pure layout shell (header / body / actions grid
 * around `<OrigamSheet>`) — it never calls `emit(...)` in its script.
 ********************************************************/
export interface IPickerEmits {}

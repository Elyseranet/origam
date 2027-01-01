import type {
    IColorHsvEmits,
    IColorModeEmits
} from './color-picker.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'

import type { TColorModes } from '../../types/ColorPicker/color-picker.type'
import type { THSVA } from '../../types/Commons/color.type'

export interface IColorPickerEditProps extends ICommonsComponentProps {
    colorHsv?: THSVA | null
    disabled?: boolean
    mode?: TColorModes
    modes?: Array<TColorModes>
    /*********************************************************
     * ariaLabel
     *
     * @description
     * Accessible name of the button that switches the colour format. Defaults to a
     * localised label.
     ********************************************************/
    ariaLabel?: string
}

/** Emits fired by `<OrigamColorPickerEdit>` — input edits the HSVA and
 *  flips between the active mode. */
export interface IColorPickerEditEmits extends IColorHsvEmits, IColorModeEmits {}

/*********************************************************
 * IColorPickerEditSlots
 *
 * @description
 * `<OrigamColorPickerEdit>` has no slot.
 ********************************************************/
export interface IColorPickerEditSlots {}

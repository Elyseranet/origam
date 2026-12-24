import type { IColorPickerCanvasProps } from '../../interfaces/ColorPicker/color-picker-canvas.interface'
import type { IColorPickerEditProps } from '../../interfaces/ColorPicker/color-picker-edit.interface'
import type { IColorPickerPreviewProps } from '../../interfaces/ColorPicker/color-picker-preview.interface'
import type { IColorPickerSwatchesProps } from '../../interfaces/ColorPicker/color-picker-swatches.interface'
import OrigamColorPicker from '../../components/ColorPicker/OrigamColorPicker.vue'

import { COLOR_MODES_NAMES } from '../../enums/ColorPicker/color-picker.enum'

export type TColorModes = `${COLOR_MODES_NAMES}`

export type TOrigamColorPicker = InstanceType<typeof OrigamColorPicker>

/*********************************************************
 * Omitted props (#752)
 *
 * @description
 * `colorHsv`, internal state handed to the parts, never had any effect on this component.
 ********************************************************/
export type TColorPickerPartProps =
    Omit<IColorPickerCanvasProps, 'colorHsv'> &
    Omit<IColorPickerEditProps, 'colorHsv'> &
    Omit<IColorPickerPreviewProps, 'colorHsv'> &
    Omit<IColorPickerSwatchesProps, 'colorHsv'>

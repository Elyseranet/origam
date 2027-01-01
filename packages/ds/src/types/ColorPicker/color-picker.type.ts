import type { IColorPickerCanvasProps } from '../../interfaces/ColorPicker/color-picker-canvas.interface'
import type { IColorPickerEditProps } from '../../interfaces/ColorPicker/color-picker-edit.interface'
import type { IColorPickerPreviewProps } from '../../interfaces/ColorPicker/color-picker-preview.interface'
import type { IColorPickerSwatchesProps } from '../../interfaces/ColorPicker/color-picker-swatches.interface'
import OrigamColorPicker from '../../components/ColorPicker/OrigamColorPicker.vue'

import { COLOR_MODES_NAMES } from '../../enums/ColorPicker/color-picker.enum'

export type TColorModes = `${COLOR_MODES_NAMES}`

/*********************************************************
 * TOrigamColorPicker
 *
 * @description
 * Instance type of `<OrigamColorPicker>`, for typing a template ref.
 ********************************************************/
export type TOrigamColorPicker = InstanceType<typeof OrigamColorPicker>

/*********************************************************
 * TColorPickerPartProps
 *
 * @description
 * Props of the colour picker parts (canvas, inputs, preview, swatches) exposed
 * by `<OrigamColorPicker>`.
 ********************************************************/
export type TColorPickerPartProps =
    Omit<IColorPickerCanvasProps, 'colorHsv'> &
    Omit<IColorPickerEditProps, 'colorHsv'> &
    Omit<IColorPickerPreviewProps, 'colorHsv'> &
    Omit<IColorPickerSwatchesProps, 'colorHsv'>

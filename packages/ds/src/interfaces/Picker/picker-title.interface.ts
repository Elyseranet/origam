import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { ITypographyProps } from '../Commons/typography.interface'

export interface IPickerTitleProps extends ICommonsComponentProps, ITagProps, IColorProps, IBgColorProps, Pick<ITypographyProps, 'fontSize' | 'fontWeight' | 'letterSpacing'> {
    /** Title text, replaced by the default slot when provided. */
    title?: string
}

/** Slot signatures for `<OrigamPickerTitle>`. The default slot wins
 *  over the `title` prop. */
export interface IPickerTitleSlots {
    /** Replaces the `title` text. */
    default?: () => any
}

/*********************************************************
 * IPickerTitleEmits
 *
 * @description
 * `<OrigamPickerTitle>` only ever renders its slot/title text — it
 * never calls `emit(...)` in its script.
 ********************************************************/
export interface IPickerTitleEmits {}

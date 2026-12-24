import type { ILabelProps } from '../../interfaces/Label/label.interface'
import OrigamRatingField from '../../components/RatingField/OrigamRatingField.vue'

export type TOrigamRatingField = InstanceType<typeof OrigamRatingField>

/*********************************************************
 * Omitted props (#752)
 *
 * @description
 * `floating`, `text` and `letterSpacing` never had any effect on this component.
 ********************************************************/
export type TRatingFieldLabelProps = Omit<ILabelProps, 'floating' | 'text' | 'letterSpacing'>

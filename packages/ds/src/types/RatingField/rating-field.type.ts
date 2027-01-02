import type { ILabelProps } from '../../interfaces/Commons/label.interface'
import OrigamRatingField from '../../components/RatingField/OrigamRatingField.vue'

/*********************************************************
 * TOrigamRatingField
 *
 * @description
 * Instance type of `<OrigamRatingField>`, for typing a template ref.
 ********************************************************/
export type TOrigamRatingField = InstanceType<typeof OrigamRatingField>

/*********************************************************
 * TRatingFieldLabelProps
 *
 * @description
 * Label props accepted by the rating field.
 ********************************************************/
export type TRatingFieldLabelProps = Omit<ILabelProps, 'floating' | 'text' | 'letterSpacing'>

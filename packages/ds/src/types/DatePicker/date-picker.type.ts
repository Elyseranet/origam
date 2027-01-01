import OrigamDatePicker from '../../components/DatePicker/OrigamDatePicker.vue'

import { DATE_MODE } from '../../enums/DatePicker/date-picker.enum'

export type TDateMode = `${DATE_MODE}`

/*********************************************************
 * TOrigamDatePicker
 *
 * @description
 * Instance type of `<OrigamDatePicker>`, for typing a template ref.
 ********************************************************/
export type TOrigamDatePicker = InstanceType<typeof OrigamDatePicker>

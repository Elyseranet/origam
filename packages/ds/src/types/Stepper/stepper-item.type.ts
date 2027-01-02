import OrigamStepperItem from '../../components/Stepper/OrigamStepperItem.vue'
import { STEPPER_ITEM_STATUS } from '../../enums/Stepper/stepper-item.enum'

/*********************************************************
 * TOrigamStepperItem
 *
 * @description
 * Instance type of `<OrigamStepperItem>`, for typing a template ref.
 ********************************************************/
export type TOrigamStepperItem = InstanceType<typeof OrigamStepperItem>

export type TStepperItemStatus = `${STEPPER_ITEM_STATUS}`

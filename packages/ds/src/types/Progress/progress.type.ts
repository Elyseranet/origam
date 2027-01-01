import OrigamProgress from '../../components/Progress/OrigamProgress.vue'

import { PROGRESS_TYPE } from '../../enums/Progress/progress.enum'

/*********************************************************
 * TProgressType
 *
 * @description
 * Shape of a progress indicator: circular or linear.
 ********************************************************/
export type TProgressType = `${PROGRESS_TYPE}`

/*********************************************************
 * TOrigamProgress
 *
 * @description
 * Instance type of `<OrigamProgress>`, for typing a template ref.
 ********************************************************/
export type TOrigamProgress = InstanceType<typeof OrigamProgress>

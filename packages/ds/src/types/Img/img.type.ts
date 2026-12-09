import OrigamImg from '../../components/Img/OrigamImg.vue'

import { CROSS_ORIGIN, FETCH_PRIORITY, IMG_STATE, REFERRER_POLICY } from '../../enums/Img/img.enum'

export type TCrossOrigin = `${CROSS_ORIGIN}` | ''

export type TFetchPriority = `${FETCH_PRIORITY}`

export type TReferrerPolicy = `${REFERRER_POLICY}`

export type TImgState = `${IMG_STATE}`

export type TOrigamImg = InstanceType<typeof OrigamImg>

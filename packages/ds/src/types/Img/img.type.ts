import OrigamImg from '../../components/Img/OrigamImg.vue'

import { CROSS_ORIGIN, FETCH_PRIORITY, IMG_STATE, REFERRER_POLICY } from '../../enums/Img/img.enum'

export type TCrossOrigin = `${CROSS_ORIGIN}` | ''

/*********************************************************
 * TFetchPriority
 *
 * @description
 * Value of the image `fetchpriority` attribute: high, low or auto.
 ********************************************************/
export type TFetchPriority = `${FETCH_PRIORITY}`

export type TReferrerPolicy = `${REFERRER_POLICY}`

/*********************************************************
 * TImgState
 *
 * @description
 * Loading state of an image: idle, loading, loaded or error.
 ********************************************************/
export type TImgState = `${IMG_STATE}`

/*********************************************************
 * TOrigamImg
 *
 * @description
 * Instance type of `<OrigamImg>`, for typing a template ref.
 ********************************************************/
export type TOrigamImg = InstanceType<typeof OrigamImg>

import OrigamSkeleton from '../../components/Skeleton/OrigamSkeleton.vue'
import { SKELETON_ANIMATION, SKELETON_SHAPE } from '../../enums/Skeleton/skeleton.enum'

/*********************************************************
 * TOrigamSkeleton
 *
 * @description
 * Instance type of `<OrigamSkeleton>`, for typing a template ref.
 ********************************************************/
export type TOrigamSkeleton = InstanceType<typeof OrigamSkeleton>

export type TSkeletonShape = `${SKELETON_SHAPE}`

/*********************************************************
 * TSkeletonAnimation
 *
 * @description
 * Animation of a skeleton placeholder: pulse, wave or none.
 ********************************************************/
export type TSkeletonAnimation = `${SKELETON_ANIMATION}`

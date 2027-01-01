import OrigamSkeleton from '../../components/Skeleton/OrigamSkeleton.vue'
import OrigamSkeletonGroup from '../../components/Skeleton/OrigamSkeletonGroup.vue'
import { SKELETON_ANIMATION, SKELETON_SHAPE } from '../../enums/Skeleton/skeleton.enum'

/*********************************************************
 * TOrigamSkeleton
 *
 * @description
 * Instance type of `<OrigamSkeleton>`, for typing a template ref.
 ********************************************************/
export type TOrigamSkeleton = InstanceType<typeof OrigamSkeleton>

/*********************************************************
 * TOrigamSkeletonGroup
 *
 * @description
 * Instance type of `<OrigamSkeletonGroup>`, for typing a template ref.
 ********************************************************/
export type TOrigamSkeletonGroup = InstanceType<typeof OrigamSkeletonGroup>

export type TSkeletonShape = `${SKELETON_SHAPE}`

/*********************************************************
 * TSkeletonAnimation
 *
 * @description
 * Animation of a skeleton placeholder: pulse, wave or none.
 ********************************************************/
export type TSkeletonAnimation = `${SKELETON_ANIMATION}`

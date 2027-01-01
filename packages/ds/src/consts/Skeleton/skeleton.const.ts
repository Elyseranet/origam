import type { InjectionKey } from 'vue'
import type { ISkeletonGroupProvide } from '../../interfaces/Skeleton/skeleton-group.interface'

/*********************************************************
 * ORIGAM_SKELETON_GROUP_KEY
 *
 * @description
 * Injection key provided by `<OrigamSkeletonGroup>`: skeletons
 * inside follow its animation and let the group announce the loading
 * once.
 ********************************************************/
export const ORIGAM_SKELETON_GROUP_KEY: InjectionKey<ISkeletonGroupProvide> = Symbol.for('origam:skeleton-group')

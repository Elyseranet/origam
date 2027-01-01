import type { ComputedRef } from 'vue'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { TSkeletonAnimation } from '../../types/Skeleton/skeleton.type'

/*********************************************************
 * ISkeletonGroupProps
 *
 * @description
 * Props of `<OrigamSkeletonGroup>`, which gives its skeleton blocks one
 * animation and one screen reader announcement.
 ********************************************************/
export interface ISkeletonGroupProps extends ICommonsComponentProps {
    /*********************************************************
     * animation
     *
     * @description
     * One animation clock for the whole group. `pulse` (default) animates
     * the group container itself, so blocks that mount at different moments
     * still breathe together. `wave` lets each block sweep its own shimmer.
     * `none` is static. Blocks inherit it unless they set their own.
     ********************************************************/
    animation?: TSkeletonAnimation
    /*********************************************************
     * label
     *
     * @description
     * Locale key of the ONE announcement made for the whole zone
     * (`role="status"`, `aria-busy="true"`). Defaults to `'origam.loading'`.
     ********************************************************/
    label?: string
}

/*********************************************************
 * ISkeletonGroupProvide
 *
 * @description
 * Shape provided to the blocks of a group.
 ********************************************************/
export interface ISkeletonGroupProvide {
    /*********************************************************
     * animation
     *
     * @description
     * Animation the blocks of the group inherit.
     ********************************************************/
    animation: ComputedRef<TSkeletonAnimation>
}

/*********************************************************
 * ISkeletonGroupEmits
 *
 * @description
 * Events of `<OrigamSkeletonGroup>`.
 ********************************************************/
export interface ISkeletonGroupEmits {}

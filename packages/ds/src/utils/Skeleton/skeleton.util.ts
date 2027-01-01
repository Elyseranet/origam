import { SKELETON_ANIMATION } from '../../enums/Skeleton/skeleton.enum'
import type { TSkeletonAnimation } from '../../types/Skeleton/skeleton.type'
import type { ISkeletonGroupProps } from '../../interfaces/Skeleton/skeleton-group.interface'
import type { ISkeletonOverrides, ISkeletonProps } from '../../interfaces/Skeleton/skeleton.interface'

/*********************************************************
 * getSkeletonHostClasses
 *
 * @description
 * Classes that turn any element into a skeleton placeholder with the
 * given animation.
 *
 * @remarks
 * Used by `<OrigamSkeleton>` and by hosts that paint themselves
 * without adding a node (the placeholder `<td>` of
 * `<OrigamDataTableRows>`), so the animation-to-class mapping exists
 * once.
 *
 * @param animation Skeleton animation.
 * @returns Classes to bind on the element.
 ********************************************************/
export function getSkeletonHostClasses (animation: TSkeletonAnimation | undefined): Array<string | Record<string, boolean>> {
    return [
        'origam--skeleton',
        {
            'origam--skeleton-wave': animation === SKELETON_ANIMATION.WAVE,
            'origam--skeleton-none': animation === SKELETON_ANIMATION.NONE
        }
    ]
}

/*********************************************************
 * splitSkeletonOverrides
 *
 * @description
 * Splits the skeleton options of `loading` between the group
 * (animation, label) and each block (color, background, radius).
 *
 * @remarks
 * `shape`, `loading`, the dimension props and `size` are dropped on
 * purpose: they describe one block, and applying one value to every
 * block would flatten a composed silhouette. An explicit `label`
 * wins over `loadingText`.
 *
 * @param overrides Skeleton options taken from `loading`.
 * @param loadingText Default announcement label.
 * @returns Group props and per-block props.
 ********************************************************/
export function splitSkeletonOverrides (
    overrides: unknown,
    loadingText?: string
): ISkeletonOverrides {
    const o = (overrides ?? {}) as Partial<ISkeletonProps>

    const group: ISkeletonGroupProps = {
        animation: o.animation,
        label: o.label ?? loadingText
    }

    const block: Pick<ISkeletonProps, 'color' | 'bgColor' | 'rounded'> = {
        color: o.color,
        bgColor: o.bgColor,
        rounded: o.rounded
    }

    return { group, block }
}

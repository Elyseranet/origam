import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ISizeProps } from '../Commons/size.interface'
import type { TSkeletonAnimation, TSkeletonShape } from '../../types/Skeleton/skeleton.type'
import type { ISkeletonGroupProps } from './skeleton-group.interface'

export interface ISkeletonProps extends ICommonsComponentProps, IColorProps, IBgColorProps, ISizeProps, IRoundedProps, IDimensionProps {
    /*********************************************************
     * shape
     *
     * @description
     * Shape of the placeholder. `circular` is always a circle and ignores the
     * radius props.
     *
     * @remarks
     * A structural discriminant, not a props preset, hence not named
     * `variant`. `circular` ignores `rounded` and the corner radius
     * props whether they come from the element or from a theme.
     ********************************************************/
    shape?: TSkeletonShape
    loading?: boolean
    /*********************************************************
     * animation
     *
     * @description
     * How the placeholder moves: `pulse` (default — an opacity breath),
     * `wave` (a shimmer sweeping across) or `none`. Left unset, a block
     * follows the `<OrigamSkeletonGroup>` it sits in, and falls back to
     * `pulse` outside any group.
     *
     * @description
     * Every animation stops after a finite number of loops
     * (`--origam-skeleton---animation-iterations`, ~10 s) and is switched
     * off under `prefers-reduced-motion: reduce` (WCAG 2.2.2).
     ********************************************************/
    animation?: TSkeletonAnimation
    /*********************************************************
     * label
     *
     * @description
     * Accessible label announced on a STANDALONE placeholder
     * (`role="status"` + `aria-label`). Carries a LOCALE KEY, not final
     * text — it is resolved through the DS `t()` mechanism, so it follows
     * the active locale out of the box. Defaults to `'origam.loading'`, the
     * shared key also used by Progress / Video / Audio / Switch for this
     * same announcement.
     * @description
     * A raw string that matches no key is returned unchanged, so
     * `label="Loading your invoices"` still works for consumers who prefer
     * to translate on their side.
     * @description
     * Ignored inside an `<OrigamSkeletonGroup>`: the group owns the one
     * announcement and its blocks are `aria-hidden`.
     ********************************************************/
    label?: string
}

/*********************************************************
 * ISkeletonEmits
 *
 * @description
 * Emits fired by `<OrigamSkeleton>` — none. `loading` drives whether
 * the placeholder or the `#default` slot renders; no state is
 * reported back.
 ********************************************************/
export interface ISkeletonEmits {}

/*********************************************************
 * ISkeletonOverrides
 *
 * @description
 * Result of `splitSkeletonOverrides()`: the `loading="{ type: 'skeleton' }"`
 * bag split between the `<OrigamSkeletonGroup>` (per zone) and each
 * primitive it contains (per block).
 ********************************************************/
export interface ISkeletonOverrides {
    /*********************************************************
     * group
     *
     * @description
     * Props applied to the skeleton group of the zone.
     ********************************************************/
    group: ISkeletonGroupProps
    /*********************************************************
     * block
     *
     * @description
     * Colour and radius props applied to each skeleton block.
     ********************************************************/
    block: Pick<ISkeletonProps, 'color' | 'bgColor' | 'rounded'>
}

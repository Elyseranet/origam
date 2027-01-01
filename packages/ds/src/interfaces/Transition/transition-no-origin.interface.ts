import type { ITransitionProps } from './transition.interface'

/*********************************************************
 * ITransitionNoOriginProps
 *
 * @description
 * Transition props without `origin`, for the transitions that neither scale
 * nor rotate.
 *
 * @remarks
 * `transform-origin` has nothing to anchor on a translate, size or
 * opacity change. It stays on `ITransitionProps` because other
 * transitions of the family, `ScaleRotate` and `Snack` in
 * particular, use it.
 ********************************************************/
export interface ITransitionNoOriginProps extends Omit<ITransitionProps, 'origin'> {}

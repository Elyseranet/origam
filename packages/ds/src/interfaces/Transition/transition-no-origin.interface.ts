import type { ITransitionProps } from './transition.interface'

/*********************************************************
 * ITransitionNoOriginProps
 *
 * @description
 * Transition props without `origin`, for the transitions that neither scale
 * nor rotate.
 ********************************************************/
export interface ITransitionNoOriginProps extends Omit<ITransitionProps, 'origin'> {}

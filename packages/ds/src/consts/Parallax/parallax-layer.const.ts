import type { IParallaxLayerProvide } from '../../interfaces/Parallax/parallax.interface'

import type { InjectionKey } from 'vue'

export const ORIGAM_PARALLAX_LAYER_KEY: InjectionKey<IParallaxLayerProvide> = Symbol.for('origam:parallax-layer')

/*********************************************************
 * PARALLAX_LAYER_VAR_SPEED
 *
 * @description
 * CSS variable holding the speed of a parallax layer.
 *
 * @remarks
 * `useParallaxRuntime` publishes these three variables on the CSS
 * scroll-driven path and the `@keyframes` of `OrigamParallaxLayer`
 * read them: the spelling is a contract between the two.
 ********************************************************/
export const PARALLAX_LAYER_VAR_SPEED = '--origam-parallax__layer---speed'
/*********************************************************
 * PARALLAX_LAYER_VAR_OFFSET_X
 *
 * @description
 * CSS variable holding the horizontal offset of a parallax layer.
 ********************************************************/
export const PARALLAX_LAYER_VAR_OFFSET_X = '--origam-parallax__layer---offset-x'
/*********************************************************
 * PARALLAX_LAYER_VAR_OFFSET_Y
 *
 * @description
 * CSS variable holding the vertical offset of a parallax layer.
 ********************************************************/
export const PARALLAX_LAYER_VAR_OFFSET_Y = '--origam-parallax__layer---offset-y'

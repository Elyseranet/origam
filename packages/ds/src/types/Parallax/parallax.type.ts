import { PARALLAX_DIRECTION, PARALLAX_EASING, PARALLAX_EVENT, PARALLAX_ORIGIN } from '../../enums/Parallax/parallax.enum'
import OrigamParallax from '../../components/Parallax/OrigamParallax.vue'

/*********************************************************
 * TParallaxDirection
 *
 * @description
 * Direction of the parallax movement: vertical, horizontal or both.
 ********************************************************/
export type TParallaxDirection = `${PARALLAX_DIRECTION}`

/*********************************************************
 * TParallaxEasing
 *
 * @description
 * Easing of the parallax movement: linear, ease-out or spring.
 ********************************************************/
export type TParallaxEasing = `${PARALLAX_EASING}`

/*********************************************************
 * TParallaxOrigin
 *
 * @description
 * Reference point of the parallax progress: `viewport` or `page-top`.
 ********************************************************/
export type TParallaxOrigin = `${PARALLAX_ORIGIN}`

/*********************************************************
 * TParallaxEvent
 *
 * @description
 * What drives the parallax: pointer move, scroll or device orientation.
 ********************************************************/
export type TParallaxEvent = `${PARALLAX_EVENT}`

/*********************************************************
 * TOrigamParallax
 *
 * @description
 * Instance type of `<OrigamParallax>`, for typing a template ref.
 ********************************************************/
export type TOrigamParallax = InstanceType<typeof OrigamParallax>

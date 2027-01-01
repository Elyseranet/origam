/*********************************************************
 * parallax-element.const
 *
 * @description
 * Movement constants of `useParallaxTransform` — the mouse-driven
 * transform builder behind `<OrigamParallaxElement>`.
 *
 * @description
 * `strength` is the only consumer-facing knob; everything below shapes
 * how that knob is converted into a CSS transform.
 ********************************************************/

/*********************************************************
 * PARALLAX_ELEMENT_DEFAULT_STRENGTH
 *
 * @description
 * Default `strength` of a parallax element.
 *
 * @remarks
 * `OrigamParallaxElement` repeats the literal in `withDefaults()`; the const
 * serves the composable.
 ********************************************************/
export const PARALLAX_ELEMENT_DEFAULT_STRENGTH = 10

/*********************************************************
 * PARALLAX_ELEMENT_MOVEMENT_DIVISOR
 *
 * @description
 * Divisor applied to `strength × pointer-offset` before it becomes a
 * px / deg amount. Keeps the default strength of 10 at a 1:1 ratio with
 * the pointer offset.
 ********************************************************/
export const PARALLAX_ELEMENT_MOVEMENT_DIVISOR = 10

/*********************************************************
 * PARALLAX_ELEMENT_MOVEMENT_BASE
 *
 * @description
 * Constant term added to every computed movement, so a pointer sitting
 * exactly at the origin still yields a non-zero (1px / 1deg / scale 1)
 * transform rather than collapsing the element.
 ********************************************************/
export const PARALLAX_ELEMENT_MOVEMENT_BASE = 1

/*********************************************************
 * PARALLAX_ELEMENT_DEPTH_TRANSLATE_FACTOR
 *
 * @description
 * Z-axis multiplier of the `depth` / `depth_inv` types: the element is
 * pushed `strength × 2` px towards the viewer, which is the amount that
 * makes the rotation read as depth at the default perspective.
 ********************************************************/
export const PARALLAX_ELEMENT_DEPTH_TRANSLATE_FACTOR = 2

/*********************************************************
 * PARALLAX_ELEMENT_VAR_X
 *
 * @description
 * CSS variable holding the horizontal movement of a `type="custom"`
 * parallax element, as a unitless number.
 *
 * @remarks
 * The value is the per-axis movement after `strength`, `axis`, `min`, `max`
 * and `cycle`, as the built-in types use it. Unitless on purpose (px for
 * translate, deg for rotate, a ratio for scale):
 * `rotate(calc(var(--origam-parallax__element---x) * 1deg))`. These names
 * are a contract with consumer stylesheets.
 ********************************************************/
export const PARALLAX_ELEMENT_VAR_X = '--origam-parallax__element---x'
/*********************************************************
 * PARALLAX_ELEMENT_VAR_Y
 *
 * @description
 * CSS variable holding the vertical movement of a `type="custom"`
 * parallax element, as a unitless number.
 ********************************************************/
export const PARALLAX_ELEMENT_VAR_Y = '--origam-parallax__element---y'

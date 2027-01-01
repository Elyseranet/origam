import { BG_FG_ROLE } from '../../enums/Commons/color.enum'

import type { IGradient } from '../../interfaces/Commons/gradient.interface'

/**
 * Accepted shapes for the `color` / `bgColor` / `textColor` props.
 *
 * Three input families, all supported transparently:
 *
 *   1. `string` — a {@link TIntent} (`'primary'`, `'success'`, …),
 *      a raw CSS color (`'#ff00aa'`, `'rgb(…)'`, `'transparent'`),
 *      a full CSS gradient (`'linear-gradient(…)'`, `'radial-gradient(…)'`,
 *      `'conic-gradient(…)'`), or a preset name prefixed with
 *      `gradient-` (e.g. `'gradient-sunset'`).
 *   2. {@link IGradient} — structured gradient descriptor. The composable
 *      resolves it to an inline `background-image: linear-gradient(…)` (or
 *      radial / conic) declaration, with intent stops translated to their
 *      respective design-token CSS variables.
 *   3. `false | null | undefined` — opt-out (no color applied).
 */
export type TColor = string | IGradient | false | null | undefined

/*********************************************************
 * TXYZ
 *
 * @description
 * Colour in the CIE XYZ space, as `[X, Y, Z]`.
 ********************************************************/
export type TXYZ = [number, number, number]
/*********************************************************
 * TLAB
 *
 * @description
 * Colour in the CIE Lab space, as `[L, a, b]`.
 ********************************************************/
export type TLAB = [number, number, number]
export type THSVA = { h: number, s: number, v: number, a?: number }
/*********************************************************
 * TRGBA
 *
 * @description
 * Colour as red, green, blue and optional alpha.
 ********************************************************/
export type TRGBA = { r: number, g: number, b: number, a?: number }
/*********************************************************
 * THSLA
 *
 * @description
 * Colour as hue, saturation, lightness and optional alpha.
 ********************************************************/
export type THSLA = { h: number, s: number, l: number, a?: number }
/*********************************************************
 * THex
 *
 * @description
 * Hexadecimal colour string, typed apart from a plain string.
 ********************************************************/
export type THex = string & { __hexBrand: never }

/*********************************************************
 * TColorType
 *
 * @description
 * Any colour input accepted by the colour utilities: a string, a number or an
 * HSVA, RGBA or HSLA object.
 ********************************************************/
export type TColorType = string | number | THSVA | TRGBA | THSLA

/*********************************************************
 * TBgFgRole
 *
 * @description
 * Visual state used to resolve a colour: `default`, `hover` or `active`.
 *
 * @remarks
 * `hover` and `active` use `bgHover` / `bgActive`, falling back to
 * `color-mix` with black. There is no `disabled` rung, see
 * `BG_FG_ROLE`.
 ********************************************************/
export type TBgFgRole = `${BG_FG_ROLE}`
import type { VARIANT, VARIANT_INPUT } from '../../enums/Commons/variant.enum'

/** String literal union for the `VARIANT` enum (button/card/chip variants). */
export type TVariant = `${VARIANT}`

/*********************************************************
 * TVariantInput
 *
 * @description
 * Visual variant of an input field: underlined, filled, solo, outlined or
 * plain.
 ********************************************************/
export type TVariantInput = `${VARIANT_INPUT}`

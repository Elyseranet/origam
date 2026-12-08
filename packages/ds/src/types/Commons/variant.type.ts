import type { IOrigamVariantRegistry } from '../../interfaces/Commons/variant.interface'
import type { VARIANT, VARIANT_INPUT } from '../../enums/Commons/variant.enum'

/** String literal union for the `VARIANT` enum (button/card/chip variants). */
export type TVariant = `${VARIANT}`

/** String literal union for the `VARIANT_INPUT` enum (input field variants). */
export type TVariantInput = `${VARIANT_INPUT}`

/*********************************************************
 * TVariantName (#1849)
 *
 * @description
 * Valeurs acceptees par la prop `variant` d'un composant : son vocabulaire
 * natif `N` PLUS les noms de presets que le projet declare pour la balise
 * `K` en augmentant `IOrigamVariantRegistry`.
 *
 * @description
 * `K & keyof IOrigamVariantRegistry` et non un conditionnel : tant que le
 * projet n'augmente rien, `keyof` vaut `never`, l'acces indexe vaut `never`
 * et l'union se replie sur `N` — comportement inchange, et la forme reste
 * lisible par le compilateur de props de Vue.
 ********************************************************/
export type TVariantName<K extends string, N extends string> = N | IOrigamVariantRegistry[K & keyof IOrigamVariantRegistry]

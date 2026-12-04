import { ERROR_PAGE_VARIANT } from '~/enums/error-page.enum'
import type { IErrorPageGlyph } from '~/interfaces/error-page.interface'

/** Statut HTTP qui donne la variante « page introuvable » ; tout autre statut prend la variante « erreur serveur ». */
export const ERROR_PAGE_NOT_FOUND_STATUS = 404

/** Pétales qui tombent (maquette : quatre). */
export const ERROR_PAGE_PETAL_COUNT = 4

/** Largeur d'affichage de l'ensō qui remplace le zéro (au plus 0,86 × 184 px) et du paysage de pied de page, pour `image-set()`. */
export const ERROR_PAGE_RING_WIDTH = 160
export const ERROR_PAGE_GROUND_WIDTH = 1440

/** Le chiffre « 4 » ou « 5 » et les ensō qui remplacent les zéros, par variante. */
export const ERROR_PAGE_GLYPHS: Record<ERROR_PAGE_VARIANT, readonly IErrorPageGlyph[]> = {
    [ERROR_PAGE_VARIANT.NOT_FOUND]: [{ text: '4' }, { ring: true }, { text: '4' }],
    [ERROR_PAGE_VARIANT.SERVER]: [{ text: '5' }, { ring: true }, { ring: true }]
}

import type { NuxtError } from '#app'

export interface IErrorPageProps {
    error: NuxtError
}

/** Un signe du code d'erreur : un chiffre, ou un ensō qui tient la place d'un zéro. */
export interface IErrorPageGlyph {
    text?: string
    ring?: boolean
}

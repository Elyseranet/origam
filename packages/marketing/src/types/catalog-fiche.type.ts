import type { ENSO_SECTION_SURFACE } from '~/enums/enso-section.enum'
import type { TEnsoSectionAfter } from '~/types/enso.type'

/** Fond et jonction d'une bande de fiche, par id de section. */
export type TCatalogFicheRhythm = Record<string, { surface: `${ENSO_SECTION_SURFACE}`, after: TEnsoSectionAfter }>

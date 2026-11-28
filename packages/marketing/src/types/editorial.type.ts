import type { ENSO_SECTION_SURFACE } from '~/enums/enso-section.enum'
import type { TEnsoSectionAfter } from '~/types/enso.type'

/** Une section de page éditoriale : ses données, son fond et ce qui la précède (props d'`EnsoSection`). */
export type TEditorialSectionView<T> = T & {
    surface: `${ENSO_SECTION_SURFACE}`
    after: TEnsoSectionAfter
}

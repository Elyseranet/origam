import type { IReferenceRow } from '~/interfaces/reference-row.interface'

export interface IComponentPropGroupsProps {
  /** Toutes les props du composant : le composant les range lui-même dans les groupes du playground. */
  items: IReferenceRow[]
}

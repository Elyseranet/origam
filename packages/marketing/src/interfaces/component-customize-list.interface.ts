import type { IReferenceRow } from '~/interfaces/reference-row.interface'

export interface IComponentCustomizeListProps {
  /** Les variables CSS du composant (nom + défaut). */
  cssVars: IReferenceRow[]
  /** L'extrait de jetons du composant ; fusionné avec les variables, jamais listé à part. */
  tokens: IReferenceRow[]
}

import type { IReferenceRow } from '~/interfaces/reference-row.interface'

export interface IComponentExposedListProps {
  /** Les membres exposés par `defineExpose`, un par ligne. */
  items: IReferenceRow[]
}

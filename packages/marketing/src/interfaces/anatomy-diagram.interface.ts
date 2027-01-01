import type { IComponentAnatomyLegendItem } from './components-catalog.interface'

export interface IAnatomyDiagramProps {
    svg: string
    viewBox?: string
    legend?: readonly IComponentAnatomyLegendItem[]
    title?: string
    desc?: string
    decorative?: boolean
}

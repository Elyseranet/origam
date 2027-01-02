import type { IStabilityParagraph } from '~/interfaces/stability.interface'

/** Une étape du guide de migration ; `pending` : dépend d'un lot pas encore livré, à revérifier avant la 3.0.0. */
export interface IMigrationStep extends IStabilityParagraph {
    id: string
    titleKey: string
    titleFallback: string
    code?: string
    lang?: 'bash' | 'ts'
    pending?: boolean
}

export interface IMigrationRename {
    component: string
    before: string
    after: string
}

export interface IMigrationRemoval {
    name: string
    replacement: string
}

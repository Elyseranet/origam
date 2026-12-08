// Compilee par variant-registry.spec.ts, jamais executee. Zero diagnostic
// attendu : chaque `@ts-expect-error` doit etre CONSOMME, sinon tsc le
// signale (TS2578) et le test echoue.
import type { IBtnProps } from '../../../../ds/src/interfaces/Btn/btn.interface'
import type { IBtnGroupProps } from '../../../../ds/src/interfaces/Btn/btn-group.interface'
import type { IFieldProps } from '../../../../ds/src/interfaces/Field/field.interface'

declare module '../../../../ds/src/interfaces/Commons/variant.interface' {
    interface IOrigamVariantRegistry {
        'origam-btn': 'primary' | 'danger'
    }
}

// Preset declare : accepte. Valeur native : toujours acceptee.
export const declared: IBtnProps['variant'] = 'primary'
export const native: IBtnProps['variant'] = 'outlined'

// Nom inconnu : refuse.
// @ts-expect-error nom absent du registre
export const unknown: IBtnProps['variant'] = 'nope'

// Un nom declare pour `origam-btn` ne fuit ni vers un autre composant...
// @ts-expect-error nom absent du registre
export const leakGroup: IBtnGroupProps['variant'] = 'primary'
// ...ni vers l'autre famille.
// @ts-expect-error nom absent du registre
export const leakField: IFieldProps['variant'] = 'primary'

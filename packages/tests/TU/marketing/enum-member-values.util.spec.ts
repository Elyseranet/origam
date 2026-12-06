/**
 * enum-member-values.util.spec.ts — #1685 §5.4 : la valeur d'exécution d'un
 * membre d'enum (`'vertical'`) vient de la déclaration, pas de la clé.
 */
import { describe, expect, it } from 'vitest'

import { enumMemberValues } from '~/utils/enum-member-values.util'

describe('enumMemberValues', () => {
    it('lit chaîne, nombre et expression', () => {
        const src = "export enum A {\n    VERTICAL = 'vertical',\n    N = 3,\n    \"Q\" = `x`, // note\n    FLAG = 1 << 2\n}"

        expect(enumMemberValues(src)).toEqual({ VERTICAL: "'vertical'", N: '3', Q: '`x`', FLAG: '1 << 2' })
    })

    it('un membre sans initialiseur est absent, jamais deviné', () => {
        expect(enumMemberValues('export enum A {\n    X,\n    Y = 2\n}')).toEqual({ Y: '2' })
    })

    it('ne casse pas sur une déclaration vide', () => {
        expect(enumMemberValues('')).toEqual({})
    })
})

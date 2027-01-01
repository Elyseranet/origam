/**
 * doc-definition-comments.spec.ts — la définition affichée est la source sans ses commentaires (#1687).
 */
import ts from 'typescript'
import { describe, expect, it } from 'vitest'

import { isIconPath, withoutComments } from '../../../marketing/scripts/extract.mjs'

const strip = (source: string) => {
    const sf = ts.createSourceFile('a.ts', source, ts.ScriptTarget.Latest, true)
    return withoutComments(sf, sf.statements[0]!)
}

describe('withoutComments', () => {
    it('retire blocs, JSDoc et `//` sans laisser de ligne vide, le reste à l\'identique', () => {
        const source = [
            'export interface A {',
            '    /*********************',
            '     * x',
            '',
            '     * @remarks',
            '     *********************/',
            '    x?: string // trailing',
            '',
            '    // alone',
            '    /** y */',
            '    y: /* inline */ number',
            '    /* before */ z: 1',
            '}',
        ].join('\n')

        expect(strip(source)).toBe('export interface A {\n    x?: string\n\n    y: number\n    z: 1\n}')
    })

    it('garde `@deprecated`, sur une ligne et sans le reste du commentaire', () => {
        const source = [
            'export enum A {',
            '    /** @deprecated Use `B` — same value. */',
            '    X = \'x\',',
            '    /****************',
            '     * y',
            '     *',
            '     * @deprecated Use `Z` instead,',
            '     * kept for now.',
            '     *',
            '     * @remarks',
            '     * internal',
            '     ****************/',
            '    Y = \'y\'',
            '}',
        ].join('\n')

        expect(strip(source)).toBe('export enum A {\n    /** @deprecated Use `B` — same value. */\n    X = \'x\',\n    /** @deprecated Use `Z` instead, kept for now. */\n    Y = \'y\'\n}')
    })

    it('garde `//` et `/*` dans une chaîne ou un type littéral de gabarit', () => {
        const source = 'export type A = \'https://x\' | \'/* kept */\' | `${string}//${number}/*` | `a${\n    // gone\n    string}// kept`'

        expect(strip(source)).toBe('export type A = \'https://x\' | \'/* kept */\' | `${string}//${number}/*` | `a${\n    string}// kept`')
    })
})

describe('isIconPath (#2098)', () => {
    const init = (source: string) => {
        const sf = ts.createSourceFile('a.ts', `const A = ${source}`, ts.ScriptTarget.Latest, true)
        return (sf.statements[0] as ts.VariableStatement).declarationList.declarations[0]!.initializer
    }

    it('écarte un tracé `_ICON`, garde les autres constantes `_ICON` et les autres noms', () => {
        expect(isIconPath('ALERT_CLOSE_ICON', init('\'M12,2A10,10 0 0,0 2,12Z\''))).toBe(true)
        expect(isIconPath('DEFAULT_ICON', init('\'mdi-close\''))).toBe(false)
        expect(isIconPath('MAP_ICON', init('{ a: 1 }'))).toBe(false)
        expect(isIconPath('OUTLINE', init('\'M12,2Z\''))).toBe(false)
    })
})

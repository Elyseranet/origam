/**
 * doc-definition-comments.spec.ts — la définition affichée est la source sans ses commentaires (#1687).
 */
import ts from 'typescript'
import { describe, expect, it } from 'vitest'

import { withoutComments } from '../../../marketing/scripts/extract.mjs'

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

    it('garde `//` et `/*` dans une chaîne ou un type littéral de gabarit', () => {
        const source = 'export type A = \'https://x\' | \'/* kept */\' | `${string}//${number}/*` | `a${\n    // gone\n    string}// kept`'

        expect(strip(source)).toBe('export type A = \'https://x\' | \'/* kept */\' | `${string}//${number}/*` | `a${\n    string}// kept`')
    })
})

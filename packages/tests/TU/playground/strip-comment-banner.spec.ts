import { describe, expect, it } from 'vitest'

import { describeTypes, stripCommentBanner } from '../../../playground/scripts/lib/definition.mjs'

describe('stripCommentBanner (#1829)', () => {
    it('drops the star-run banner line and keeps the real JSDoc', () => {
        expect(stripCommentBanner('*******************************************************\nborderInlineStart\n\nLargeur logique')).toBe('borderInlineStart\n\nLargeur logique')
    })

    it('drops the closing star-run banner line too', () => {
        expect(stripCommentBanner('*****\nColors the CURRENT page only.\n*****')).toBe('Colors the CURRENT page only.')
    })

    it('leaves a plain description untouched', () => {
        expect(stripCommentBanner('Bottom-right corner only.')).toBe('Bottom-right corner only.')
        expect(stripCommentBanner('a * b\n**bold**')).toBe('a * b\n**bold**')
    })

    it('passes null / undefined through', () => {
        expect(stripCommentBanner(null)).toBeNull()
        expect(stripCommentBanner(undefined)).toBeUndefined()
    })

    it('is applied by describeTypes', () => {
        expect(describeTypes({ tsType: 'string', options: null, description: '*****\nfoo' }, {}).description).toBe('foo')
    })
})

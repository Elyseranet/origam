import { describe, expect, it } from 'vitest'

import { surfaceBackgroundFor, tokenStylesForIntent } from '@origam/utils/Commons/color.util'

describe('surfaceBackgroundFor', () => {
    it('resolves an intent to its default background token', () => {
        expect(surfaceBackgroundFor('primary')).toBe(tokenStylesForIntent('primary', 'default')['background-color'])
    })

    it('keeps a raw CSS colour as is', () => {
        expect(surfaceBackgroundFor('#ff0080')).toBe('#ff0080')
    })

    it('returns undefined for an empty or non-colour value', () => {
        expect(surfaceBackgroundFor(undefined)).toBeUndefined()
        expect(surfaceBackgroundFor('')).toBeUndefined()
        expect(surfaceBackgroundFor('not-a-colour')).toBeUndefined()
    })
})

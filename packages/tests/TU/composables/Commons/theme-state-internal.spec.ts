// #1868 — `useThemeState` is internal: absent from the public composables barrel.
import { describe, expect, it } from 'vitest'
import * as publicComposables from '@origam/composables'

describe('useThemeState visibility (#1868)', () => {
    it('is not part of the public composables surface, useTheme is', () => {
        expect((publicComposables as Record<string, unknown>).useThemeState).toBeUndefined()
        expect(typeof publicComposables.useTheme).toBe('function')
    })
})

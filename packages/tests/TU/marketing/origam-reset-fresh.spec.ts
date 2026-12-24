import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const script = resolve(__dirname, '../../../marketing/scripts/generate-origam-reset.mjs')

describe('origam theme reset (#2047)', () => {
    it('matches what the generator extracts from the DS token sheets', () => {
        expect(() => execFileSync(process.execPath, [script, '--check'], { stdio: 'pipe' })).not.toThrow()
    })
})

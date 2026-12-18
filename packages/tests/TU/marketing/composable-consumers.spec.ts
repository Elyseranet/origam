/**
 * #602 — `computeComposableConsumers` : les consommateurs d'un composable se lisent dans le code, par resolution
 * d'import (barrels `export *` compris), jamais dans une note ecrite a la main.
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { computeComposableConsumers } from '../../../marketing/scripts/composable-consumers.mjs'

let root: string
const write = (rel: string, text: string) => {
    const file = path.join(root, rel)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, text)
    return file
}

beforeAll(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'origam-consumers-'))
    write('composables/index.ts', "export * from './A/a.composable'\nexport * from './B/b.composable'\n")
    write('composables/A/a.composable.ts', 'export function useA () { return 1 }\nexport function createA () { return 2 }\n')
    write('composables/B/b.composable.ts', "import { useA } from '../index'\nexport function useB () { return useA() }\n")
    write('composables/C/c.composable.ts', "import { useA } from '../A/a.composable'\nexport function useC () { return 3 }\n")
    // A shadowed twin: same export name, file not among the catalogue survivors.
    write('composables/D/a.composable.ts', 'export function useA () { return 4 }\n')
    write('components/X/OrigamX.vue', "<script setup lang=\"ts\">\nimport { useA } from '../../composables'\nconst a = useA()\n</script>\n<template><div>{{ a }}</div></template>\n")
    write('components/Y/OrigamY.vue', "<script setup lang=\"ts\">\nimport { useA } from '../../composables/D/a.composable'\nconst a = useA()\n</script>\n<template><div>{{ a }}</div></template>\n")
    write('components/Z/OrigamZ.vue', "<script setup lang=\"ts\">\nimport type { useA } from '../../composables'\ntype T = typeof useA\n</script>\n<template><div /></template>\n")
})

afterAll(() => fs.rmSync(root, { recursive: true, force: true }))

describe('computeComposableConsumers (#602)', () => {
    const run = () => computeComposableConsumers({
        composables: [
            { file: path.join(root, 'composables/A/a.composable.ts'), slug: 'use-a', name: 'useA', symbols: ['createA'] },
            { file: path.join(root, 'composables/B/b.composable.ts'), slug: 'use-b', name: 'useB' },
            { file: path.join(root, 'composables/C/c.composable.ts'), slug: 'use-c', name: 'useC' },
        ],
        components: [
            { file: path.join(root, 'components/X/OrigamX.vue'), slug: 'x', name: 'OrigamX' },
            { file: path.join(root, 'components/Y/OrigamY.vue'), slug: 'y', name: 'OrigamY' },
            { file: path.join(root, 'components/Z/OrigamZ.vue'), slug: 'z', name: 'OrigamZ' },
        ],
    })

    it('follows an `export *` barrel to the declaring file, components first then composables', () => {
        expect(run().get('use-a#useA')).toEqual([
            { kind: 'component', slug: 'x', name: 'OrigamX' },
            { kind: 'composable', slug: 'use-b', name: 'useB' },
        ])
    })

    it('ignores a dead import, a type-only import and a shadowed twin of the same name', () => {
        const a = run().get('use-a#useA')!.map(c => c.name)
        expect(a).not.toContain('useC') // imported, never referenced
        expect(a).not.toContain('OrigamZ') // `import type`
        expect(a).not.toContain('OrigamY') // resolves to composables/D, not a survivor
    })

    it('keeps one list per exported symbol of the file: the key is (file, symbol)', () => {
        const all = run()
        expect(all.get('use-a#createA')).toEqual([]) // nobody calls the twin, and useA's callers are not its callers
        expect(all.has('use-a#useA')).toBe(true)
    })

    it('gives a composable nobody calls an empty list, never undefined', () => {
        expect(run().get('use-c#useC')).toEqual([])
    })
})

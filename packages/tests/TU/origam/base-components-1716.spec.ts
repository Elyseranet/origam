// #1716 — BASE_COMPONENTS must stay what the architect's criterion says it is. Recomputed from the
// source tree, never from a hand-kept number: a brick qualifies when
//   (1) >= 2 OTHER families import its .vue (forms `../X/OrigamY.vue`, `../X`, `../../components/X`)
//   (2) its `I{F}Props` is referenced by >= 2 OTHER families' interfaces/types (extends, Pick, Omit, ref),
//       `Commons` excluded.
import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { BASE_COMPONENTS } from '@origam/consts/Commons/commons.const'

const SRC = path.resolve(__dirname, '../../../ds/src')

// Owner decision (#1716, 2026-12-02): Messages and Counter are INCLUDED in the form base although
// they fail criterion (2) (architect's measure). Exempt from (2) only, never from (1).
const CRITERION_2_EXCEPTIONS = ['Messages', 'Counter']

const walk = (dir: string): string[] => readdirSync(dir).flatMap(f => {
    const p = path.join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
})
const family = (file: string, root: string) => path.relative(path.join(SRC, root), file).split(path.sep)[0]

const vueFiles = walk(path.join(SRC, 'components')).filter(f => f.endsWith('.vue'))
const typeFiles = [...walk(path.join(SRC, 'interfaces')), ...walk(path.join(SRC, 'types'))].filter(f => f.endsWith('.ts'))

const importers = (fam: string) => new Set(vueFiles.filter(f => {
    const own = family(f, 'components')
    if (own === fam) return false
    const re = new RegExp(`from '(?:\\.\\./|\\.\\./\\.\\./components/)${fam}(?:/[^']*)?'`)
    return re.test(readFileSync(f, 'utf8'))
}).map(f => family(f, 'components')))

const componentFamilies = new Set(vueFiles.map(f => family(f, 'components')))
// #1709 — a family's shared declarations live in `Commons/` (`Commons/field.interface.ts`): the file name still says whose they are.
const declarationFamily = (file: string) => {
    const folder = family(file, file.includes(`${path.sep}interfaces${path.sep}`) ? 'interfaces' : 'types')
    if (folder !== 'Commons') return folder
    const named = path.basename(file).split('.')[0].replace(/(?:^|-)(\w)/g, (_, c: string) => c.toUpperCase())
    return componentFamilies.has(named) ? named : 'Commons'
}

const reusers = (fam: string) => new Set(typeFiles.filter(f => {
    const own = declarationFamily(f)
    if (own === fam || own === 'Commons') return false
    return new RegExp(`\\bI${fam}Props\\b`).test(readFileSync(f, 'utf8'))
}).map(declarationFamily))

const BRICKS = Object.entries(BASE_COMPONENTS).flatMap(([module, names]) => names.map(name => ({ module, name })))

describe('BASE_COMPONENTS (#1716)', () => {
    it('lists the 8 owner-decided bricks, form base + overlay base', () => {
        expect(BASE_COMPONENTS.form).toEqual(['Input', 'Field', 'Picker', 'SelectionControl', 'Label', 'Messages', 'Counter'])
        expect(BASE_COMPONENTS.overlay).toEqual(['Overlay'])
    })

    it('lists each brick once, and each is a real component family', () => {
        const names = BRICKS.map(b => b.name)
        expect(new Set(names).size).toBe(names.length)
        for (const n of names) expect(vueFiles.some(f => family(f, 'components') === n), n).toBe(true)
    })

    it.each(BRICKS)('$name ($module): imported by >= 2 other families', ({ name }) => {
        expect(importers(name).size, [...importers(name)].join(',')).toBeGreaterThanOrEqual(2)
    })

    it.each(BRICKS.filter(b => !CRITERION_2_EXCEPTIONS.includes(b.name)))(
        '$name ($module): props reused by >= 2 other families',
        ({ name }) => {
            expect(reusers(name).size, [...reusers(name)].join(',')).toBeGreaterThanOrEqual(2)
        }
    )

    it('the exceptions are real exceptions: they really fail criterion 2 (else drop them)', () => {
        for (const n of CRITERION_2_EXCEPTIONS) expect(reusers(n).size, n).toBeLessThan(2)
    })
})

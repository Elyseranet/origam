/**
 * Self-test for `one-file-per-surface.mjs`.
 *
 * MUST_FLAG pins recall on the real shapes #364 removed (Icon slots, ItemGroup
 * props/emits/slots, Transition props variants, a two-hook composable file).
 * MUST_NOT_FLAG pins precision: a surface shared by many components, and one
 * file holding a props + an emits + a slots interface of ONE component, must
 * never be flagged.
 *
 * Run: node packages/ds/scripts/guards/one-file-per-surface.selftest.mjs
 */

import { findMultiHookFiles, findMultiSurfaceFiles } from './one-file-per-surface.mjs'

const decl = (file, names) => names.map(n => [n, file])
const surfaces = (macros, declarations) => findMultiSurfaceFiles({ macros, declaredIn: new Map(declarations) }).ids

const cases = [
    ['MUST_FLAG', 'two components, two props interfaces, one file',
        surfaces([{ kind: 'Props', name: 'IAProps' }, { kind: 'Props', name: 'IBProps' }], [...decl('f.ts', ['IAProps', 'IBProps'])]).length === 1],
    ['MUST_FLAG', 'two slots interfaces in one file (Icon shape)',
        surfaces([{ kind: 'Slots', name: 'IClassIconSlots' }, { kind: 'Slots', name: 'ISvgIconSlots' }], [...decl('icon.ts', ['IClassIconSlots', 'ISvgIconSlots'])]).length === 1],
    ['MUST_FLAG', 'type-alias emits count as a surface too',
        surfaces([{ kind: 'Emits', name: 'IAEmits' }, { kind: 'Emits', name: 'IBEmits' }], [...decl('e.ts', ['IAEmits', 'IBEmits'])]).length === 1],
    ['MUST_FLAG', 'a hook file exporting two hooks',
        findMultiHookFiles(new Map([['c.composable.ts', ['useA', 'useB']]])).ids.length === 1],
    ['MUST_NOT_FLAG', 'one surface shared by many components',
        surfaces([{ kind: 'Props', name: 'ITransitionProps' }, { kind: 'Props', name: 'ITransitionProps' }], [...decl('t.ts', ['ITransitionProps'])]).length === 0],
    ['MUST_NOT_FLAG', 'props + emits + slots of one component in one file',
        surfaces([{ kind: 'Props', name: 'IXProps' }, { kind: 'Emits', name: 'IXEmits' }, { kind: 'Slots', name: 'IXSlots' }], [...decl('x.ts', ['IXProps', 'IXEmits', 'IXSlots'])]).length === 0],
    ['MUST_NOT_FLAG', 'two surfaces in two different files',
        surfaces([{ kind: 'Props', name: 'IAProps' }, { kind: 'Props', name: 'IBProps' }], [['IAProps', 'a.ts'], ['IBProps', 'b.ts']]).length === 0],
    ['MUST_NOT_FLAG', 'an unresolved macro type is skipped, not guessed',
        surfaces([{ kind: 'Props', name: 'IGhost' }], []).length === 0],
    ['MUST_NOT_FLAG', 'overload signatures of one hook count once',
        findMultiHookFiles(new Map([['c.composable.ts', ['useEventListener', 'useEventListener', 'useEventListener']]])).ids.length === 0],
    ['MUST_NOT_FLAG', 'non-hook helper exported next to one hook',
        findMultiHookFiles(new Map([['c.composable.ts', ['useA', 'makeB']]])).ids.length === 0]
]

let failures = 0
for (const [group, label, ok] of cases) {
    if (ok) console.log(`  ok    ${group} — ${label}`)
    else { console.log(`  FAIL  ${group} — ${label}`); failures++ }
}

if (failures) {
    console.log(`FAIL — ${failures} self-test case(s) failed.`)
    process.exit(1)
}
console.log(`PASS — ${cases.length} cases.`)

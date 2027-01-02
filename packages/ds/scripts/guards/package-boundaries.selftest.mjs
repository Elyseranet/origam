/**
 * Self-test for `package-boundaries.mjs`: table errors, recall on every import
 * shape that crosses a boundary, precision on what is allowed.
 */
import { packageOf } from '../packages.mjs'
import { findForbiddenImports, findTableErrors } from './package-boundaries.mjs'

const TABLE = {
    core: { dependsOn: [], families: ['Btn'] },
    overlay: { dependsOn: ['core'], families: ['Menu'] },
    form: { dependsOn: ['core', 'overlay'], families: ['Field'] }
}
const FILES = {
    'consts/Commons/a.const.ts': '',
    'consts/Menu/menu.const.ts': '',
    'consts/index.ts': `export * from './Menu/menu.const'`,
    'globals.d.ts': '',
    'components/Btn/OrigamBtn.vue': '',
    'components/Menu/OrigamMenu.vue': '',
    'components/Menu/index.ts': '',
    'types/Menu/menu.type.ts': '',
    'consts/Field/field.const.ts': ''
}
const count = (file, code) => findForbiddenImports(new Map(Object.entries({ ...FILES, [file]: code })), TABLE).violations.length

const CASES = [
    ['Commons imports a family', 1, () => count('utils/Commons/b.util.ts', `import { A } from '../../consts/Menu/menu.const'`)],
    ['type-only import', 1, () => count('utils/Commons/b.util.ts', `import type { A } from '../../types/Menu/menu.type'`)],
    ['re-export', 1, () => count('utils/Commons/b.util.ts', `export * from '../../consts/Menu/menu.const'`)],
    ['multi-line import, double quotes', 1, () => count('utils/Commons/b.util.ts', `import {\n  A\n} from "../../consts/Menu/menu.const"`)],
    ['dynamic import of an SFC', 1, () => count('components/Btn/OrigamBtn.vue', `const c = () => import('../Menu/OrigamMenu.vue')`)],
    ['@/ alias', 1, () => count('utils/Commons/b.util.ts', `import { A } from '@/consts/Menu/menu.const'`)],
    ['family barrel', 1, () => count('utils/Commons/b.util.ts', `import { A } from '../../components/Menu'`)],
    ['root entry (core) imports a family', 1, () => count('origam-core.ts', `import { A } from './consts/Menu/menu.const'`)],
    ['dependency the package does not declare', 1, () => count('components/Menu/OrigamMenu.vue', `import { F } from '../../consts/Field/field.const'`)],
    ['declared dependency', 0, () => count('components/Field/OrigamField.vue', `import { A } from '../../consts/Menu/menu.const'`)],
    ['same package', 0, () => count('components/Menu/OrigamMenu.vue', `import { A } from '../../consts/Menu/menu.const'`)],
    ['core from anywhere', 0, () => count('components/Menu/OrigamMenu.vue', `import { A } from '../../consts/Commons/a.const'`)],
    ['commented-out import', 0, () => count('utils/Commons/b.util.ts', `// import { A } from '../../consts/Menu/menu.const'`)],
    ['npm package', 0, () => count('utils/Commons/b.util.ts', `import { ref } from 'vue'`)],
    ['layer barrel as target', 0, () => count('origam.ts', `import * as c from './consts'`)],
    ['table: sound', 0, () => findTableErrors(['Btn', 'Menu', 'Field'], TABLE).length],
    ['table: unlisted family', 1, () => findTableErrors(['Btn', 'Menu', 'Field', 'New'], TABLE).length],
    ['table: family that no longer exists', 1, () => findTableErrors(['Btn', 'Menu'], TABLE).length],
    ['table: family listed twice', 1, () => findTableErrors(['Btn'], { core: { dependsOn: [], families: ['Btn', 'Btn'] } }).length],
    ['table: dependency declared below', 1, () => findTableErrors([], { a: { dependsOn: ['b'], families: [] }, b: { dependsOn: [], families: [] } }).length],
    ['packageOf: real table, family in a layer', 'form', () => packageOf('types/TextField/text-field.type.ts')],
    ['packageOf: Commons', 'core', () => packageOf('types/Commons/text-field.type.ts')],
    ['packageOf: nested resource', 'core', () => packageOf('assets/locales/en.json')]
]

let failures = 0
console.log('─'.repeat(70) + '\nSelf-test: package-boundaries\n' + '─'.repeat(70))
for (const [label, expected, run] of CASES) {
    const actual = run()
    if (actual === expected) { console.log(`  ok    ${label}`); continue }
    console.log(`  FAIL  ${label} — expected ${expected}, got ${actual}`)
    failures++
}
if (failures) { console.log(`FAIL — ${failures} case(s).`); process.exit(1) }
console.log(`PASS — ${CASES.length} cases.`)

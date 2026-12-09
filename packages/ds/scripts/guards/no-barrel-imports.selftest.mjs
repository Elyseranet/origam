/**
 * Self-test for `no-barrel-imports.mjs`: recall on every import shape that
 * reaches a barrel, precision on file imports, comments and packages.
 */
import { findBarrelSpecifiers } from './lib/barrel-imports.mjs'

const SRC = '/r/src'
const BARRELS = new Set(['/r/src/enums', '/r/src/nuxt', '/r/src/components/Btn', '/r/src/assets/locales'])
const run = (code, file = '/r/src/consts/Commons/a.const.ts') => findBarrelSpecifiers(code, file, SRC, BARRELS)

const MUST_FLAG = [
    ['named import from a layer barrel', `import { A } from '../../enums'`],
    ['type import', `import type { A } from '../../enums'`],
    ['re-export', `export type { A } from '../../enums'`],
    ['multi-line import', `import {\n  A,\n  B\n} from '../../enums'`],
    ['family barrel, sibling', `import { OrigamBtn } from '../Btn'`, '/r/src/components/Chart/OrigamChart.vue'],
    ['family barrel, via components/', `import { OrigamBtn } from '../../components/Btn'`, '/r/src/consts/Icon/icon.const.ts'],
    ['namespace import of a JSON barrel', `import * as m from '../../assets/locales'`],
    ['double-quoted specifier', `import type { A } from "../../enums"`],
    ['trailing slash', `import { A } from '../../enums/'`],
    ['@/ alias', `import { A } from '@/enums'`],
    ['dynamic import', `const m = await import('../../enums')`],
    ['barrel going UP from an index.ts', `export type { A } from '../enums'`, '/r/src/nuxt/index.ts']
]
const MUST_NOT_FLAG = [
    ['import of the defining file', `import { A } from '../../enums/Commons/mdi.enum'`],
    ['package import', `import { ref } from 'vue'`],
    ['commented-out line import', `// import { A } from '../../enums'`],
    ['block comment', `/* import { A } from '@/enums' */`],
    ['barrel re-exporting DOWN', `export * from './Commons'`, '/r/src/enums/index.ts'],
    ['type-only namespace import (keyof typeof)', `import type * as C from "../../enums"`],
    ['family file import', `import OrigamBtn from '../Btn/OrigamBtn.vue'`, '/r/src/components/Chart/OrigamChart.vue'],
    ['src-root entry file', `import { A } from './enums'`, '/r/src/origam.ts'],
    ['dir without index.ts', `import { A } from '../../utils'`]
]

let failures = 0
console.log('─'.repeat(70) + '\nSelf-test: no-barrel-imports\n' + '─'.repeat(70))
for (const [label, code, file] of MUST_FLAG) {
    if (run(code, file).length === 0) { console.log(`  FAIL  ${label} — missed`); failures++ } else console.log(`  ok    ${label}`)
}
for (const [label, code, file] of MUST_NOT_FLAG) {
    if (run(code, file).length > 0) { console.log(`  FAIL  ${label} — falsely flagged`); failures++ } else console.log(`  ok    ${label}`)
}
if (failures) { console.log(`FAIL — ${failures} case(s).`); process.exit(1) }
console.log(`PASS — ${MUST_FLAG.length + MUST_NOT_FLAG.length} cases (${MUST_FLAG.length} recall, ${MUST_NOT_FLAG.length} precision).`)

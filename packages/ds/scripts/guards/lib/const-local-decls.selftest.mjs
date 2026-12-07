/*********************************************************
 * Self-test de `constLocalDecls` (#1028) — les DEUX sens
 *
 * Run: `node packages/ds/scripts/guards/lib/const-local-decls.selftest.mjs`
 ********************************************************/
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { constLocalDecls } from './const-local-decls.mjs'

const src = mkdtempSync(path.join(tmpdir(), 'const-local-'))

try {
    mkdirSync(path.join(src, 'components/Foo'), { recursive: true })
    mkdirSync(path.join(src, 'components/Bar'), { recursive: true })
    mkdirSync(path.join(src, 'consts/Foo'), { recursive: true })
    mkdirSync(path.join(src, 'utils'), { recursive: true })
    writeFileSync(path.join(src, 'components/Foo/OrigamFoo.vue'), '<script setup>const a = "--origam-foo---script-only: x"</script>\n<style scoped>\n.a { --origam-foo---resolved: red; }\n</style>')
    writeFileSync(path.join(src, 'components/Bar/OrigamBar.vue'), '<style>.b { --origam-bar---local: 1px; }</style>')

    const fooConst = path.join(src, 'consts/Foo/foo.const.ts')

    // Sens 1 : la declaration locale du composant frere est reconnue.
    assert.ok(constLocalDecls(fooConst, src).has('--origam-foo---resolved'))
    // Sens 2 : ni une autre famille, ni le script, ni un fichier hors consts/ ne masquent une reference morte.
    assert.ok(!constLocalDecls(fooConst, src).has('--origam-bar---local'))
    assert.ok(!constLocalDecls(fooConst, src).has('--origam-foo---script-only'))
    assert.equal(constLocalDecls(path.join(src, 'utils/x.util.ts'), src).size, 0)
    assert.equal(constLocalDecls(path.join(src, 'consts/Nope/nope.const.ts'), src).size, 0)

    console.log('✓ const-local-decls : 5/5')
} finally {
    rmSync(src, { recursive: true, force: true })
}

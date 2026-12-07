/*********************************************************
 * Synthese locale d'une table de consts → son composant (#1028)
 *
 * @description
 * `token-var-channels` exempte une custom property declaree dans le `<style>`
 * du MEME fichier (« LOCAL SYNTHESIS IS NOT A DEAD CHANNEL »). Une table de
 * preset (`consts/Blockquote/blockquote.const.ts`) lit pourtant l'indirection
 * d'instance que declare `components/Blockquote/OrigamBlockquote.vue` : deux
 * fichiers. Le lien est le DOSSIER — `consts/<Dir>/` ↔ `components/<Dir>/` —
 * sans heuristique de nom.
 *
 * @description
 * ⛔ Le perimetre reste celui d'UN composant : une reference vers la
 * declaration locale d'un AUTRE composant continue de rougir, comme chez le
 * frere (« so an actually-dead cross-component reference is never masked »).
 ********************************************************/
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

import { findVarDeclarations } from './css-var-scan.mjs'

/** Noms declares dans les blocs `<style>` des `.vue` de `components/<Dir>/`, pour un fichier de `consts/<Dir>/`. */
export function constLocalDecls (file, srcDir) {
    const rel = path.relative(path.join(srcDir, 'consts'), file)
    const segments = rel.split(path.sep)
    if (rel.startsWith('..') || path.isAbsolute(rel) || segments.length < 2) return new Set()

    const dir = path.join(srcDir, 'components', segments[0])
    if (!existsSync(dir) || !statSync(dir).isDirectory()) return new Set()

    const names = new Set()
    for (const entry of readdirSync(dir).filter((f) => f.endsWith('.vue'))) {
        const raw = readFileSync(path.join(dir, entry), 'utf8')
        for (const m of raw.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)) {
            for (const decl of findVarDeclarations(m[1])) names.add(decl.name)
        }
    }
    return names
}

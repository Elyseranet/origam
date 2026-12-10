/*********************************************************
 * Controle de croissance des baselines (#1023)
 *
 * @description
 * Une baseline ne doit que DECROITRE (cf. `lib/baseline.mjs`). Le garde de chaque
 * famille rend vert un ID ajoute a la baseline : rien ne distinguait « dette
 * heritee » de « dette que je viens de creer » (#1013 : 8 entrees ajoutees a la main
 * contre une decision du proprietaire, CI verte). On compare donc le NOMBRE d'entrees
 * de chaque `baseline/*.json` a celui du merge-base avec `baseRef`.
 *
 * DEROGATION : un trailer de commit `Baseline-Growth: <fichier> — <raison>` dans
 * `merge-base..HEAD` (le nom du fichier sans `.json` doit y figurer : la decision
 * est prise fichier par fichier). Elle est IMPRIMEE, jamais silencieuse.
 *
 * ⛔ Fichiers enumeres par l'index git (`listRepoFiles`, #966), jamais le disque.
 * ⛔ Ref de base introuvable = ECHEC, pas un vert : un garde muet ressemble a un depot propre.
 *
 * shortcut: compare des COMPTES, pas des ensembles — remplacer 3 entrees par 3 autres passe.
 * A durcir (ensemble ajoute \ retire) si ce cas se produit.
 ********************************************************/
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { listRepoFiles } from './git-files.mjs'

const git = (repoRoot, args) => execFileSync('git', args, { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024 })

const count = (json) => {
    const parsed = JSON.parse(json)
    if (Array.isArray(parsed)) return parsed.length
    // comment-format.json is keyed by file: one entry per key.
    if (parsed && typeof parsed === 'object') return Object.keys(parsed).length
    throw new Error('baseline must be a JSON array or object')
}

/** Pur : { name, now, base }[] + messages de commit -> { growths, waived } */
export function classify (entries, commitMessages) {
    const waivers = commitMessages.flatMap(m => [...m.matchAll(/^Baseline-Growth:\s*(.+)$/gim)].map(x => x[1]))
    const growths = []
    const waived = []
    for (const e of entries.filter(e => e.now > e.base)) {
        const stem = e.name.replace(/\.json$/, '')
        const named = new RegExp(`(^|[^\\w-])${stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\w-])`)
        const reason = waivers.find(w => named.test(w))
        ;(reason ? waived : growths).push({ ...e, reason })
    }
    return { growths, waived }
}

export function measure ({ repoRoot, baselineDir, baseRef }) {
    let mergeBase
    try {
        mergeBase = git(repoRoot, ['merge-base', 'HEAD', baseRef]).trim()
    } catch (error) {
        throw new Error(`baseline-growth: cannot resolve merge-base with « ${baseRef} » (shallow clone? run « git fetch origin develop »; CI needs fetch-depth: 0). ${error.message}`)
    }
    const rel = path.relative(repoRoot, baselineDir)
    const files = listRepoFiles(baselineDir, repoRoot).filter(f => f.endsWith('.json'))
    const entries = files.map((file) => {
        const name = path.basename(file)
        let base = 0 // absent at the merge-base = a new baseline, every entry is growth
        try { base = count(git(repoRoot, ['show', `${mergeBase}:${rel}/${name}`])) } catch { /* new file */ }
        return { name, base, now: count(readFileSync(file, 'utf8')) }
    })
    const messages = git(repoRoot, ['log', '--format=%B%x00', `${mergeBase}..HEAD`]).split('\0')
    return { entries, mergeBase, ...classify(entries, messages) }
}

/*********************************************************
 * Execution d'UNE garde par `run-all.mjs` (#1016)
 *
 * @description
 * Le runner avalait l'echec dans un `catch {}` nu : une garde qui ne se
 * CHARGE pas (import casse, SyntaxError, module absent) etait comptee comme
 * une violation, sans un mot sur son nom ni sur la cause. Ici stderr est
 * relaye ET lu : le trailer `Node.js vXX` que Node imprime apres toute
 * exception non rattrapee distingue un plantage d'une violation, qu'une
 * garde signale elle-meme par `process.exit(1)` sans ce trailer.
 ********************************************************/
import { spawnSync } from 'node:child_process'

/** @returns {{ status: 'pass' | 'violation' | 'crash', code: number | null, signal: string | null, stderr: string }} */
export function runGuard(file) {
    const run = spawnSync(process.execPath, [file], { stdio: [ 'inherit', 'inherit', 'pipe' ], encoding: 'utf8' })
    const stderr = run.stderr ?? ''

    process.stderr.write(stderr)

    if (run.status === 0) return { status: 'pass', code: 0, signal: null, stderr }

    const crashed = run.status === null || /^Node\.js v\d+/m.test(stderr)

    return { status: crashed ? 'crash' : 'violation', code: run.status, signal: run.signal, stderr }
}

import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { IPlaygroundInstance } from '../../../playground/src/interfaces/Scene/playground-instance.interface'

/*********************************************************
 * Scene sets (#1727, L6)
 *
 * @description
 * A Histoire Variant written as a scene — generated from the story source
 * (init-state evaluated, `state.x` resolved, `v-for` unrolled, native wrappers as
 * `html:<tag>`) and committed as `_scenes/<spec>.json`, keyed `<Story>::<Variant title>`.
 * An entry's `approximations` lists what the generator could not carry over.
 ********************************************************/
const SCENES_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', '_scenes')

interface ISceneSetEntry { roots: IPlaygroundInstance[], approximations: string[] }

export function loadScenes (set: string): (key: string) => IPlaygroundInstance[] {
    const entries: Record<string, ISceneSetEntry> = JSON.parse(readFileSync(join(SCENES_DIR, `${set}.json`), 'utf8'))

    return (key) => {
        const entry = entries[key]
        if (!entry) throw new Error(`scene "${key}" is not in _scenes/${set}.json`)
        return entry.roots
    }
}

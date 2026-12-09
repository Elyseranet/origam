/*********************************************************
 * Detection des imports de barrel internes (#366)
 *
 * @description
 * Un « barrel » est un dossier de `packages/ds/src` qui porte un `index.ts`.
 * Importer le DOSSIER (`'../../enums'`) plutot que le fichier (`'../../enums/Commons/mdi.enum'`)
 * recree le cycle d'initialisation mesure sous #366 : le graphe d'execution
 * passe de acyclique a 138 fichiers pris dans un cycle, et un binding capture
 * au niveau module vaut `undefined` selon l'ordre d'entree.
 *
 * PERIMETRE : les barrels de COUCHE (enfants directs de `src/` portant un `index.ts` :
 * interfaces, types, enums, consts, utils, composables, components, classes, directives...),
 * ceux du tableau de #366. Les barrels de famille (`components/Btn/index.ts`) ne sont pas couverts.
 *
 * Detection par RESOLUTION (le specifier designe-t-il un dossier a `index.ts` ?),
 * pas par liste de noms de barrels : un nouveau dossier `index.ts` est couvert
 * sans que personne n'ait a s'en souvenir. Les barrels eux-memes (`index.ts`)
 * peuvent se re-exporter vers le BAS (`./Commons`) : seul un specifier qui
 * REMONTE (`../`) depuis un `index.ts` est flagge (cas `nuxt/index.ts`).
 ********************************************************/
import path from 'node:path'

const SPECIFIER = /(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(['"])([^'"\n]+)\1/g

// `import type * as X from '<barrel>'` : namespace needed for `keyof typeof X` (commons.interface.ts),
// erased at compile time, so no runtime edge. shortcut: tolerated by shape, re-check if a 2nd use appears.
const TYPE_NAMESPACE = /\bimport\s+type\s*\*\s*as\s+\w+\s+from\s*(['"])[^'"\n]+\1/g

export function stripComments (source) {
    return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1')
}

/**
 * @param source        contenu du fichier
 * @param file          chemin absolu de l'importeur
 * @param srcRoot       chemin absolu de packages/ds/src
 * @param barrelDirs    Set des dossiers absolus portant un index.ts
 * @returns string[]    specifiers qui designent un barrel
 */
export function findBarrelSpecifiers (source, file, srcRoot, barrelDirs) {
    if (path.dirname(file) === srcRoot) return [] // src/origam.ts, origam-core.ts, ssr.ts : public entries
    const isBarrel = path.basename(file) === 'index.ts'
    const found = []
    for (const [, , spec] of stripComments(source).replace(TYPE_NAMESPACE, '').matchAll(SPECIFIER)) {
        let target
        if (spec.startsWith('@/')) target = path.join(srcRoot, spec.slice(2))
        else if (spec.startsWith('.')) target = path.resolve(path.dirname(file), spec)
        else continue
        if (isBarrel && !spec.startsWith('..')) continue
        if (barrelDirs.has(target.replace(/\/$/, ''))) found.push(spec)
    }
    return found
}

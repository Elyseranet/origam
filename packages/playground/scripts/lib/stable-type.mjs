import { readFileSync } from 'node:fs'

/*
 * #1997 — a type imported from a bundled `.d.ts` (vue-router's `RouteLocationRaw`)
 * is printed by the checker with the file's MINIFIED alias names (`string | Jr | Wr`),
 * which change at every vue-router build. Such a name is a 1-2 letter capitalised
 * identifier; no DS type is named that way (`T`/`I`/`E` prefix + PascalCase).
 * Root fix: print the type as origam's own interface DECLARES it (`RouteLocationRaw`),
 * read from the declaration range vue-component-meta gives for the prop.
 */
export const MINIFIED_ALIAS = /\b[A-Z][A-Za-z]?\b/

export function stableTsType (printed, declarations) {
    if (typeof printed !== 'string' || !MINIFIED_ALIAS.test(printed)) return printed

    const decl = declarations?.[0]
    if (!decl?.file || !decl.range) return printed

    const text = readFileSync(decl.file, 'utf8').slice(decl.range[0], decl.range[1])
    const declared = /^\s*[\w$]+\??\s*:\s*([^;\n]+?)\s*$/.exec(text)?.[1]

    if (!declared || MINIFIED_ALIAS.test(declared)) return printed

    return /\bundefined\b/.test(printed) && !/\bundefined\b/.test(declared) ? `${declared} | undefined` : declared
}

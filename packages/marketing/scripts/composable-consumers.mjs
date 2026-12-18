/**
 * composable-consumers.mjs — who CALLS each composable (#602 #603 #604).
 *
 * The seed claimed consumers in prose ("used by OrigamSnackbar") and 4 of those claims were false. This
 * computes them from the code instead, by import resolution:
 *
 *   • every `.vue` (its `<script>` blocks) and every composable file is parsed;
 *   • each VALUE import is resolved to its module, then through `export *` barrels to the file that DECLARES
 *     the symbol (TypeScript checker, alias following) — `composables/index.ts` is no obstacle;
 *   • it counts only when the local binding is referenced beyond its own import (a dead import is no consumer)
 *     and the declaring file is a catalogued composable under the name the catalogue gives it.
 *
 * Input is caller-supplied (the catalogue's survivors after slug de-duplication), so a shadowed twin
 * never inherits the other one's consumers. Every exported symbol of a file has its own list: the key is
 * `${slug}#${symbolName}`, because the key of a symbol is (file, name), not the name alone.
 */

import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
/** @type {import('typescript')} */
const ts = require('typescript')

const SCRIPT_BLOCK = /<script\b[^>]*>([\s\S]*?)<\/script>/g

const scriptText = (file) => {
    const text = fs.readFileSync(file, 'utf8')
    if (!file.endsWith('.vue')) return text
    return [...text.matchAll(SCRIPT_BLOCK)].map(m => m[1]).join('\n')
}

/** Value imports of one file: [{ local, imported, spec }]. Type-only imports are not consumption. */
function valueImports (sf) {
    const out = []
    for (const st of sf.statements) {
        if (!ts.isImportDeclaration(st) || !st.importClause || st.importClause.isTypeOnly) continue
        if (!ts.isStringLiteral(st.moduleSpecifier)) continue
        const named = st.importClause.namedBindings
        if (!named || !ts.isNamedImports(named)) continue
        for (const el of named.elements) {
            if (el.isTypeOnly) continue
            out.push({ local: el.name.text, imported: (el.propertyName ?? el.name).text, spec: st.moduleSpecifier.text })
        }
    }
    return out
}

/** True when `local` is referenced somewhere other than its own import specifier. */
function isReferenced (sf, local) {
    let found = false
    const visit = (node) => {
        if (found) return
        if (ts.isImportDeclaration(node)) return
        if (ts.isIdentifier(node) && node.text === local) { found = true; return }
        ts.forEachChild(node, visit)
    }
    visit(sf)
    return found
}

/**
 * @param {object} p
 * @param {{ file: string, slug: string, name: string, symbols?: string[] }[]} p.composables survivors of the catalogue (absolute files); `name` is the primary export, `symbols` the other exports of the file
 * @param {{ file: string, slug: string, name: string }[]} p.components   catalogue components (absolute files)
 * @returns {Map<string, { kind: 'component' | 'composable', slug: string, name: string }[]>} `slug#symbol` → consumers
 */
export function computeComposableConsumers ({ composables, components }) {
    const options = {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        noEmit: true,
        skipLibCheck: true,
        types: [],
    }
    const consumers = [
        ...components.map(c => ({ ...c, kind: 'component' })),
        ...composables.map(c => ({ ...c, kind: 'composable' })),
    ]

    // Phase 1 — parse every consumer and resolve its imports, so the program can be rooted on what they reach.
    const parsed = consumers.map((consumer) => {
        const sf = ts.createSourceFile(consumer.file, scriptText(consumer.file), ts.ScriptTarget.ES2022, true)
        const imports = valueImports(sf).flatMap((imp) => {
            const resolved = ts.resolveModuleName(imp.spec, consumer.file, options, ts.sys).resolvedModule?.resolvedFileName
            return resolved && !resolved.includes('node_modules') ? [{ ...imp, resolved }] : []
        })
        return { consumer, sf, imports }
    })
    const roots = new Set([...composables.map(c => c.file), ...parsed.flatMap(p => p.imports.map(i => i.resolved))])
    const program = ts.createProgram([...roots], options)
    const checker = program.getTypeChecker()

    const byFile = new Map(composables.map(c => [path.resolve(c.file), c]))
    const declaringFile = (resolved, name) => {
        const moduleSf = program.getSourceFile(resolved)
        const moduleSym = moduleSf && checker.getSymbolAtLocation(moduleSf)
        const exported = moduleSym && checker.getExportsOfModule(moduleSym).find(s => s.name === name)
        if (!exported) return undefined
        const sym = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported
        return sym.declarations?.[0]?.getSourceFile().fileName
    }

    const keyOf = (c, name) => `${c.slug}#${name}`
    const result = new Map(composables.flatMap(c => [c.name, ...(c.symbols ?? [])].map(n => [keyOf(c, n), new Map()])))
    for (const { consumer, sf, imports } of parsed) {
        for (const imp of imports) {
            const declared = declaringFile(imp.resolved, imp.imported)
            const target = declared && byFile.get(path.resolve(declared))
            if (!target || ![target.name, ...(target.symbols ?? [])].includes(imp.imported) || target.slug === consumer.slug) continue
            if (!isReferenced(sf, imp.local)) continue
            result.get(keyOf(target, imp.imported)).set(`${consumer.kind}:${consumer.slug}`, { kind: consumer.kind, slug: consumer.slug, name: consumer.name })
        }
    }

    // Components first, then composables, each by name — a stable order, so the fixture dump does not churn.
    const rank = { component: 0, composable: 1 }
    return new Map([...result].map(([key, found]) => [
        key,
        [...found.values()].sort((a, b) => rank[a.kind] - rank[b.kind] || a.name.localeCompare(b.name)),
    ]))
}

import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

import type { Plugin } from 'vite'

import {
    LITE_TOKENS_COMMENT_REGEX,
    LITE_TOKENS_COMPONENT_FILE_REGEX,
    LITE_TOKENS_HEAD_SEPARATOR,
    LITE_TOKENS_IMPORT_REGEX,
    LITE_TOKENS_LINE_COMMENT_REGEX,
    LITE_TOKENS_MODULE_EXTENSIONS,
    LITE_TOKENS_NAME_REGEX,
    LITE_TOKENS_PREFIX,
    LITE_TOKENS_SHEETS,
    LITE_TOKENS_UTILITIES_SHEET,
    LITE_TOKENS_VIRTUAL_PREFIX
} from '../consts/Commons/lite-tokens.const'
import type { ILiteTokenIndex, ILiteTokenState, ITokenRule } from '../interfaces/Commons/lite-tokens.interface'

const VIRTUAL_ID_PREFIX = `\0${LITE_TOKENS_VIRTUAL_PREFIX}`

/*********************************************************
 * tokenHead (#1911)
 *
 * @description
 * `--origam-btn-group---border-width` → `btn-group`.
 ********************************************************/
export function tokenHead (name: string): string {
    return name.slice(LITE_TOKENS_PREFIX.length).split(LITE_TOKENS_HEAD_SEPARATOR)[0]
}

/*********************************************************
 * virtualHead (#1911)
 *
 * @description
 * `\0virtual:origam-tokens/btn.css?direct` → `btn`. The query Vite adds (`?direct`, `?inline&used`) is dropped, the head is what is left before `.css`.
 ********************************************************/
export function virtualHead (id: string): string {
    return id.slice(VIRTUAL_ID_PREFIX.length).split('?')[0].replace(/\.css$/, '')
}

/*********************************************************
 * parseTokenSheet (#1911)
 *
 * @description
 * Innermost blocks of a token sheet, comments dropped. The sheets only nest `@media { selector { … } }`, and their values carry no `{`, `}` or `;`.
 ********************************************************/
export function parseTokenSheet (css: string): ITokenRule[] {
    const rules = new Map<string, ITokenRule>()
    const stack: string[] = []
    let buf = ''
    const flush = () => {
        const colon = buf.indexOf(':')
        if (stack.length && colon > 0) {
            const key = stack.join('\n')
            if (!rules.has(key)) rules.set(key, {preludes: [...stack], decls: []})
            rules.get(key)!.decls.push([buf.slice(0, colon).trim(), buf.slice(colon + 1).trim()])
        }
        buf = ''
    }
    for (const ch of css.replace(LITE_TOKENS_COMMENT_REGEX, '')) {
        if (ch === '{') {
            stack.push(buf.trim())
            buf = ''
        } else if (ch === '}') {
            flush()
            stack.pop()
        } else if (ch === ';') {
            flush()
        } else {
            buf += ch
        }
    }
    return [...rules.values()]
}

/*********************************************************
 * emitTokenRules (#1911)
 *
 * @description
 * Re-serialises the declarations `keep` accepts, each under its original selector chain.
 ********************************************************/
export function emitTokenRules (rules: ITokenRule[], keep: (name: string) => boolean): string {
    let out = ''
    for (const rule of rules) {
        const decls = rule.decls.filter(([name]) => keep(name))
        if (!decls.length) continue
        const body = decls.map(([name, value]) => `${name}:${value}`).join(';')
        out += rule.preludes.reduceRight((inner, prelude) => `${prelude}{${inner}}`, body) + '\n'
    }
    return out
}

function componentNames (dir: string, acc: Set<string>): Set<string> {
    for (const entry of readdirSync(dir, {withFileTypes: true})) {
        const match = LITE_TOKENS_COMPONENT_FILE_REGEX.exec(entry.name)
        if (entry.isDirectory()) componentNames(join(dir, entry.name), acc)
        else if (match) acc.add(kebab(match[1]))
    }
    return acc
}

function kebab (pascal: string): string {
    return pascal.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
}

function stripComments (code: string): string {
    return code.replace(LITE_TOKENS_COMMENT_REGEX, '').replace(LITE_TOKENS_LINE_COMMENT_REGEX, '$1')
}

function resolveModule (from: string, spec: string): string | null {
    const base = resolve(dirname(from), spec)
    for (const ext of LITE_TOKENS_MODULE_EXTENSIONS) {
        const candidate = base + ext
        if (existsSync(candidate) && statSync(candidate).isFile()) return candidate
    }
    return null
}

/*********************************************************
 * byCodeUnit (#1911)
 *
 * @description
 * Explicit code-unit comparator: same order as the default sort, without locale dependence.
 ********************************************************/
function byCodeUnit (a: string, b: string): number {
    if (a < b) return -1
    return a > b ? 1 : 0
}

function buildTokenRefs (rules: ITokenRule[], isComponentHead: (head: string) => boolean): Map<string, Set<string>> {
    const refs = new Map<string, Set<string>>()
    for (const rule of rules) {
        for (const [name, value] of rule.decls) {
            const head = tokenHead(name)
            if (!isComponentHead(head)) continue
            if (!refs.has(head)) refs.set(head, new Set())
            addComponentRefs(refs.get(head)!, head, value, isComponentHead)
        }
    }
    return refs
}

function addComponentRefs (into: Set<string>, head: string, value: string, isComponentHead: (head: string) => boolean): void {
    for (const [ref] of value.matchAll(LITE_TOKENS_NAME_REGEX)) {
        const refHead = tokenHead(ref)
        if (refHead !== head && isComponentHead(refHead)) into.add(refHead)
    }
}

function readUtilitiesSeeds (utilitiesPath: string): string[] {
    if (!existsSync(utilitiesPath)) return []
    return [...readFileSync(utilitiesPath, 'utf8').replace(LITE_TOKENS_COMMENT_REGEX, '').matchAll(LITE_TOKENS_NAME_REGEX)].map(([n]) => tokenHead(n))
}

function assertKnownFamilies (includeTokens: string[], refs: Map<string, Set<string>>): void {
    const unknown = includeTokens.filter((head) => !refs.has(head))
    if (unknown.length) {
        const quoted = unknown.map((h) => `"${h}"`).join(', ')
        throw new Error(`[origam] \`lite.includeTokens\`: unknown token family ${quoted}. Valid names: ${[...refs.keys()].sort(byCodeUnit).join(', ')}`)
    }
}

/*********************************************************
 * createLiteTokenIndex (#1911)
 *
 * @description
 * Splits `light.css` + `dark.css` into the baseline and per-head blocks.
 * @description
 * A head is a component head when it is a component's kebab name or starts with one (`bracket-connector` → Bracket): an unknown head stays in the baseline, so a new semantic tier is shipped rather than lost.
 * @description
 * The heads the utilities sheet reads (`.origam--skeleton` → `skeleton`) stay in the baseline too: a utility class may be used without its component.
 * @description
 * `includeTokens` (#1911, owner decision) forces families into the baseline, for application CSS that reads a component token without rendering the component. An unknown family throws, listing the valid ones.
 * @description
 * `headsFor(sfc)` reads the SFC AND the DS modules it imports, transitively (`OrigamMasonry` → `grid.const` → `--origam-grid---gap-*`), then closes over the `var()` references between heads.
 ********************************************************/
export function createLiteTokenIndex (tokensDir: string, componentsDir: string, includeTokens: string[] = []): ILiteTokenIndex {
    const rules = LITE_TOKENS_SHEETS.flatMap((sheet) => parseTokenSheet(readFileSync(join(tokensDir, sheet), 'utf8')))
    const components = [...componentNames(componentsDir, new Set())]
    const isComponentHead = (head: string) => components.some((c) => head === c || head.startsWith(`${c}-`))
    const srcRoot = `${dirname(componentsDir)}/`

    const refs = buildTokenRefs(rules, isComponentHead)

    const close = (seeds: string[]): Set<string> => {
        const found = new Set<string>()
        const queue = [...seeds]
        while (queue.length) {
            const head = queue.pop()!
            if (found.has(head) || !refs.has(head)) continue
            found.add(head)
            queue.push(...refs.get(head)!)
        }
        return found
    }

    const utilitiesSeeds = readUtilitiesSeeds(join(tokensDir, LITE_TOKENS_UTILITIES_SHEET))
    assertKnownFamilies(includeTokens, refs)
    const baselineHeads = close([...utilitiesSeeds, ...includeTokens])
    const isSplitHead = (head: string) => isComponentHead(head) && !baselineHeads.has(head)

    const moduleCache = new Map<string, {names: string[], deps: string[]}>()
    const scanModule = (file: string) => {
        if (!moduleCache.has(file)) {
            const code = readFileSync(file, 'utf8')
            const clean = file.endsWith('.vue') ? code : stripComments(code)
            const names = [...clean.matchAll(LITE_TOKENS_NAME_REGEX)].map(([n]) => tokenHead(n))
            const deps = [...clean.matchAll(LITE_TOKENS_IMPORT_REGEX)]
                .map((m) => resolveModule(file, m[1]))
                .filter((dep): dep is string => !!dep && !dep.endsWith('.vue') && safeRealpath(dep).startsWith(safeRealpath(srcRoot)))
            moduleCache.set(file, {names, deps})
        }
        return moduleCache.get(file)!
    }

    const headsCache = new Map<string, string[]>()
    const headsFor = (file: string): string[] => {
        if (headsCache.has(file)) return headsCache.get(file)!
        const own = LITE_TOKENS_COMPONENT_FILE_REGEX.exec(file.split('/').pop() ?? '')
        const seeds = own ? [kebab(own[1])] : []
        const seen = new Set<string>()
        const files = [file]
        while (files.length) {
            const current = files.pop()!
            if (seen.has(current)) continue
            seen.add(current)
            const scan = scanModule(current)
            seeds.push(...scan.names)
            files.push(...scan.deps)
        }
        const heads = [...close(seeds)].filter(isSplitHead).sort(byCodeUnit)
        headsCache.set(file, heads)
        return heads
    }

    const cssCache = new Map<string, string>()
    return {
        baseline: emitTokenRules(rules, (name) => !isSplitHead(tokenHead(name))),
        css: (head) => {
            if (!cssCache.has(head)) cssCache.set(head, isSplitHead(head) ? emitTokenRules(rules, (name) => tokenHead(name) === head) : '')
            return cssCache.get(head)!
        },
        headsFor
    }
}

/*********************************************************
 * createLiteTokenState (#1911)
 *
 * @description
 * Holds the index and rebuilds it when a token sheet changes in dev.
 ********************************************************/
export function createLiteTokenState (tokensDir: string, componentsDir: string, includeTokens: string[] = []): ILiteTokenState {
    const state: ILiteTokenState = {
        index: createLiteTokenIndex(tokensDir, componentsDir, includeTokens),
        sheets: [...LITE_TOKENS_SHEETS, LITE_TOKENS_UTILITIES_SHEET].map((sheet) => join(tokensDir, sheet)),
        reload: () => {
            state.index = createLiteTokenIndex(tokensDir, componentsDir, includeTokens)
        }
    }
    return state
}

/*********************************************************
 * liteTokensVitePlugin (#1911)
 *
 * @description
 * Appends to each compiled origam SFC one `import` per component token head it reads, so a component brings its own tokens into the chunk that uses it.
 * @description
 * Appended, not prepended: the SFC's sourcemap stays valid.
 * @description
 * Dev: the token sheets are watched; an edit rebuilds the index, invalidates the virtual blocks and calls `onReload` (the module regenerates the baseline).
 ********************************************************/
export function liteTokensVitePlugin (state: ILiteTokenState, componentsDir: string, onReload?: () => void): Plugin {
    const roots = [componentsDir, safeRealpath(componentsDir)].map((dir) => dir.endsWith('/') ? dir : `${dir}/`)
    return {
        name: 'origam:lite-tokens',
        enforce: 'post',
        buildStart () {
            for (const sheet of state.sheets) this.addWatchFile(sheet)
        },
        resolveId: (id) => id.startsWith(LITE_TOKENS_VIRTUAL_PREFIX) ? `\0${id}` : undefined,
        load: (id) => id.startsWith(VIRTUAL_ID_PREFIX) ? state.index.css(virtualHead(id)) : undefined,
        transform (code, id) {
            if (id.includes('?') || !id.endsWith('.vue') || !roots.some((root) => id.startsWith(root))) return undefined
            const imports = state.index.headsFor(id).map((head) => `import "${LITE_TOKENS_VIRTUAL_PREFIX}${head}.css";`)
            return imports.length ? {code: `${code}\n${imports.join('\n')}\n`, map: null} : undefined
        },
        handleHotUpdate ({file, server, modules}) {
            if (!state.sheets.includes(file)) return undefined
            state.reload()
            onReload?.()
            const stale = [...server.moduleGraph.idToModuleMap.entries()].filter(([id]) => id.startsWith(VIRTUAL_ID_PREFIX)).map(([, mod]) => mod)
            for (const mod of stale) server.moduleGraph.invalidateModule(mod)
            return [...modules, ...stale]
        }
    }
}

function safeRealpath (path: string): string {
    try {
        return realpathSync(path)
    } catch {
        return path
    }
}

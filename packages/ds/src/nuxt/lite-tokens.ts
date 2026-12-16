import { readdirSync, readFileSync, realpathSync } from 'node:fs'
import { join } from 'node:path'

import type { Plugin } from 'vite'

import {
    LITE_TOKENS_COMMENT_REGEX,
    LITE_TOKENS_COMPONENT_FILE_REGEX,
    LITE_TOKENS_HEAD_SEPARATOR,
    LITE_TOKENS_NAME_REGEX,
    LITE_TOKENS_PREFIX,
    LITE_TOKENS_SHEETS,
    LITE_TOKENS_VIRTUAL_PREFIX
} from '../consts/Commons/lite-tokens.const'
import type { ILiteTokenIndex, ITokenRule } from '../interfaces/Commons/lite-tokens.interface'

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

/*********************************************************
 * createLiteTokenIndex (#1911)
 *
 * @description
 * Splits `light.css` + `dark.css` into the baseline and per-head blocks.
 * @description
 * A head is a component head when it is a component's kebab name or starts with one (`bracket-connector` → Bracket): an unknown head stays in the baseline, so a new semantic tier is shipped rather than lost.
 ********************************************************/
export function createLiteTokenIndex (tokensDir: string, componentsDir: string): ILiteTokenIndex {
    const rules = LITE_TOKENS_SHEETS.flatMap((sheet) => parseTokenSheet(readFileSync(join(tokensDir, sheet), 'utf8')))
    const components = [...componentNames(componentsDir, new Set())]
    const isComponentHead = (head: string) => components.some((c) => head === c || head.startsWith(`${c}-`))

    const refs = new Map<string, Set<string>>()
    for (const rule of rules) {
        for (const [name, value] of rule.decls) {
            const head = tokenHead(name)
            if (!isComponentHead(head)) continue
            if (!refs.has(head)) refs.set(head, new Set())
            for (const [ref] of value.matchAll(LITE_TOKENS_NAME_REGEX)) {
                const refHead = tokenHead(ref)
                if (refHead !== head && isComponentHead(refHead)) refs.get(head)!.add(refHead)
            }
        }
    }

    const cssCache = new Map<string, string>()
    const cache = new Map<string, string[]>()
    const headsFor = (file: string): string[] => {
        if (cache.has(file)) return cache.get(file)!
        const own = LITE_TOKENS_COMPONENT_FILE_REGEX.exec(file.split('/').pop() ?? '')
        const seeds = [...readFileSync(file, 'utf8').matchAll(LITE_TOKENS_NAME_REGEX)].map(([n]) => tokenHead(n))
        const found = new Set<string>()
        const queue = own ? [kebab(own[1]), ...seeds] : seeds
        while (queue.length) {
            const head = queue.pop()!
            if (found.has(head) || !refs.has(head)) continue
            found.add(head)
            queue.push(...refs.get(head)!)
        }
        const heads = [...found].sort()
        cache.set(file, heads)
        return heads
    }

    return {
        baseline: emitTokenRules(rules, (name) => !isComponentHead(tokenHead(name))),
        css: (head) => {
            if (!cssCache.has(head)) cssCache.set(head, emitTokenRules(rules, (name) => tokenHead(name) === head))
            return cssCache.get(head)!
        },
        headsFor
    }
}

/*********************************************************
 * liteTokensVitePlugin (#1911)
 *
 * @description
 * Appends to each compiled origam SFC one `import` per component token head it reads, so a component brings its own tokens into the chunk that uses it.
 * @description
 * Appended, not prepended: the SFC's sourcemap stays valid.
 ********************************************************/
export function liteTokensVitePlugin (index: ILiteTokenIndex, componentsDir: string): Plugin {
    const roots = [componentsDir, safeRealpath(componentsDir)].map((dir) => dir.endsWith('/') ? dir : `${dir}/`)
    return {
        name: 'origam:lite-tokens',
        enforce: 'post',
        resolveId: (id) => id.startsWith(LITE_TOKENS_VIRTUAL_PREFIX) ? `\0${id}` : undefined,
        load: (id) => id.startsWith(VIRTUAL_ID_PREFIX) ? index.css(id.slice(VIRTUAL_ID_PREFIX.length, -'.css'.length)) : undefined,
        transform (code, id) {
            if (id.includes('?') || !id.endsWith('.vue') || !roots.some((root) => id.startsWith(root))) return undefined
            const imports = index.headsFor(id).map((head) => `import "${LITE_TOKENS_VIRTUAL_PREFIX}${head}.css";`)
            return imports.length ? {code: `${code}\n${imports.join('\n')}\n`, map: null} : undefined
        }
    }
}

function safeRealpath (dir: string): string {
    try {
        return realpathSync(dir)
    } catch {
        return dir
    }
}

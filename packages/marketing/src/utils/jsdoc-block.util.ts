/**
 * jsdoc-block.util.ts — pure parser of the DS block-banner JSDoc (`/*****` … `*****\/`).
 *
 * The TypeScript compiler's own `comment` stops at the first tag, so on a banner
 * (`name`, then `@description`, then `@example`) it returns the asterisk line and
 * the name: junk. This reads the raw comment instead.
 */

import type { IJsDocBlock, IJsDocExample } from '../interfaces/jsdoc-block.interface'

const FENCE = /^```\s*([\w-]*)\s*$/
const TAG = /^@(\w+)\s*(.*)$/

/** Raw comment text → its content lines (comment markers, banner rows and the ` * ` gutter removed). */
function contentLines (raw: string): string[] {
    return raw
        .replace(/^\s*\/\*+/, '')
        .replace(/\*+\/\s*$/, '')
        .split('\n')
        .map(line => line.replace(/^\s*\*+(?: |$)/, '').replace(/\s+$/, ''))
}

/** Join the lines of one paragraph with a space, paragraphs with a blank line; fenced code stays verbatim. */
function toProse (lines: string[]): string {
    const out: string[] = []
    let para: string[] = []
    let inFence = false
    const flush = () => { if (para.length) out.push(para.join(' ')); para = [] }
    for (const line of lines) {
        if (FENCE.test(line.trim())) { flush(); inFence = !inFence; out.push(line); continue }
        if (inFence) { out.push(line); continue }
        if (!line.trim()) { flush(); continue }
        para.push(line.trim())
    }
    flush()
    return out.join('\n\n').trim()
}

function toExample (lines: string[]): IJsDocExample | null {
    const body = [...lines]
    while (body.length && !body[0].trim()) body.shift()
    let title = ''
    if (body.length && !FENCE.test(body[0].trim())) title = body.shift()!.trim()
    const open = body.findIndex(l => FENCE.test(l.trim()))
    let lang = 'ts'
    let code: string[]
    if (open === -1) {
        code = body
    } else {
        lang = FENCE.exec(body[open].trim())![1] || 'ts'
        const close = body.findIndex((l, i) => i > open && FENCE.test(l.trim()))
        code = body.slice(open + 1, close === -1 ? undefined : close)
    }
    const text = code.join('\n').trim()
    return text ? { title, code: text, lang } : null
}

/**
 * `@description` sections win; without any, the untagged prose is used and its leading
 * one-word line (the banner title: the symbol's own name) is dropped.
 */
export function parseJsDocBlock (raw: string): IJsDocBlock {
    const untagged: string[] = []
    const descriptions: string[][] = []
    const examples: IJsDocExample[] = []
    const params: Record<string, string> = {}
    let returns = ''
    let current: { tag: string, lines: string[] } | null = null
    let inFence = false

    const close = () => {
        if (!current) return
        if (current.tag === 'description') descriptions.push(current.lines)
        else if (current.tag === 'returns') returns = toProse(current.lines)
        else if (current.tag === 'param') {
            // `@param {Type} [name=x] - text`: only the name and the text are kept.
            const param = /^(?:\{[^}]*\}\s*)?\[?([\w$.]+)[^\s\]]*\]?\s*(?:[-–—]\s+)?([\s\S]*)$/.exec(toProse(current.lines))
            if (param?.[2]) params[param[1]!] = param[2]
        }
        else if (current.tag === 'example') { const ex = toExample(current.lines); if (ex) examples.push(ex) }
        current = null
    }

    for (const line of contentLines(raw)) {
        if (FENCE.test(line.trim())) inFence = !inFence
        const tag = inFence ? null : TAG.exec(line.trim())
        if (tag) {
            close()
            current = { tag: tag[1], lines: tag[2] ? [tag[2]] : [] }
        } else if (current) {
            current.lines.push(line)
        } else {
            untagged.push(line)
        }
    }
    close()

    let description = descriptions.map(toProse).filter(Boolean).join('\n\n')
    if (!description) {
        const prose = untagged.slice()
        while (prose.length && !prose[0].trim()) prose.shift()
        if (prose.length && /^[A-Za-z_$][\w$]*$/.test(prose[0].trim())) prose.shift()
        description = toProse(prose)
    }
    return { description, examples, params, returns }
}

/** The hero blurb of a catalogue entry: the first paragraph of the description (a list or a code fence never opens it). */
export function jsDocLede (description: string): string {
    const first = description.split('\n\n')[0] ?? ''
    return first.startsWith('```') ? '' : first.trim()
}

/**
 * #2017 — detection of SFC "default" rules still carrying the scoped weight.
 *
 * A DEFAULT rule is one whose resolved selector is a single `.origam-block` or
 * `.origam-block__element` class: no modifier (`--`), no pseudo-class, no
 * combinator. Its declarations must sit in `@at-root :global(#{&}) { … }`, so
 * they compile to the bare class at (0,1,0) instead of `.x[data-v-…]` (0,2,0),
 * and an app rule of equal specificity overrides them whatever the injection
 * order (in Nuxt `lite` the DS CSS is inlined AFTER the app's).
 *
 * Exempt: a class the template puts on a CHILD COMPONENT (`<origam-btn
 * class="origam-snackbar-item__dismiss">`). That rule is the parent overriding
 * the child's own default and must keep its scoped weight to beat it.
 * Exempt too: `$variables` (moving them would change their Sass scope) and
 * `@extend`.
 */

export function parse (src) {
  let i = 0
  const n = src.length
  const root = { type: 'root', children: [], start: 0, end: n }
  const stack = [root]
  let stmtStart = null
  const skipWs = () => { while (i < n && /\s/.test(src[i])) i++ }
  const top = () => stack[stack.length - 1]
  while (i < n) {
    const c = src[i]
    if (stmtStart === null) {
      if (/\s/.test(c)) { i++; continue }
      if (c === '/' && src[i + 1] === '/') { const e = src.indexOf('\n', i); const end = e < 0 ? n : e; top().children.push({ type: 'comment', start: i, end }); i = end; continue }
      if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); const end = e < 0 ? n : e + 2; top().children.push({ type: 'comment', start: i, end }); i = end; continue }
      if (c === '}') { const node = stack.pop(); node.bodyEnd = i; node.end = i + 1; i++; continue }
      stmtStart = i
    }
    if (c === '"' || c === "'") { const q = c; i++; while (i < n && src[i] !== q) { if (src[i] === '\\') i++; i++ } i++; continue }
    if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); i = e < 0 ? n : e + 2; continue }
    if (c === '/' && src[i + 1] === '/' && src[i - 1] !== ':') { const e = src.indexOf('\n', i); i = e < 0 ? n : e; continue }
    if (c === '#' && src[i + 1] === '{') { let d = 0; do { if (src[i] === '{') d++; else if (src[i] === '}') d--; i++ } while (i < n && d > 0); continue }
    if (c === '(') { let d = 0; do { const ch = src[i]; if (ch === '"' || ch === "'") { const q = ch; i++; while (i < n && src[i] !== q) { if (src[i] === '\\') i++; i++ } } else if (ch === '(') d++; else if (ch === ')') d--; i++ } while (i < n && d > 0); continue }
    if (c === ';') { const header = src.slice(stmtStart, i).trim(); top().children.push({ type: header.startsWith('@') ? 'at-stmt' : 'decl', start: stmtStart, end: i + 1, header }); stmtStart = null; i++; continue }
    if (c === '{') { const header = src.slice(stmtStart, i).trim(); const node = { type: header.startsWith('@') ? 'at' : 'rule', start: stmtStart, header, bodyStart: i + 1, children: [] }; top().children.push(node); stack.push(node); stmtStart = null; i++; continue }
    if (c === '}') { // declaration without trailing ;
      const header = src.slice(stmtStart, i).trim(); if (header) top().children.push({ type: 'decl', start: stmtStart, end: i, header, noSemi: true }); stmtStart = null; continue }
    i++
  }
  if (stack.length !== 1) throw new Error('unbalanced braces')
  return root
}

const DEFAULT_RE = /^\.origam-(?!-)[a-z0-9-]+?(__[a-z0-9-]+)*$/
const STYLE_RE = /^<style\b([^>]*)>([\s\S]*?)^<\/style>/gm
const TEMPLATE_RE = /^<template>([\s\S]*)^<\/template>/m
const COMPONENT_TAG_RE = /^<(origam-|Origam|[A-Z]|component\b)/

export const resolveSelector = (parent, header) => header.split(',').map(h => h.trim())
    .flatMap(h => (parent ?? ['']).map(p => h.includes('&') ? h.replaceAll('&', p) : (p ? `${p} ${h}` : h)))

export const isDefaultSelector = (resolved) => resolved.length === 1 && DEFAULT_RE.test(resolved[0]) && !resolved[0].includes('--')

export const isMovable = (node) => (node.type === 'decl' && !node.header.startsWith('$')) || (node.type === 'at-stmt' && node.header.startsWith('@include'))

/** True when the template puts `cls` on a child component tag. */
export function classOnComponent (template, cls) {
    return [...template.matchAll(new RegExp(`(?<![\\w-])${cls}(?![\\w-])`, 'g'))]
        .some((m) => COMPONENT_TAG_RE.test(template.slice(template.lastIndexOf('<', m.index)).match(/^<[\w-]+/)?.[0] ?? ''))
}

/** Default rules of one SFC that still hold a declaration outside `@at-root :global(#{&})`. */
export function findScopedDefaults (sfc) {
    const template = (sfc.match(TEMPLATE_RE) ?? ['', ''])[1]
    const found = []
    for (const m of sfc.matchAll(STYLE_RE)) {
        if (!/\bscoped\b/.test(m[1])) continue
        const visit = (node, sel) => {
            for (const ch of node.children ?? []) {
                if (ch.type === 'rule') {
                    const resolved = resolveSelector(sel, ch.header)
                    if (isDefaultSelector(resolved) && !classOnComponent(template, resolved[0].slice(1))) {
                        const decl = ch.children.find(isMovable)
                        if (decl) found.push({ selector: resolved[0], declaration: decl.header.split('\n')[0] })
                    }
                    visit(ch, resolved)
                } else if (ch.type === 'at') visit(ch, sel)
            }
        }
        visit(parse(m[2]), null)
    }
    return found
}

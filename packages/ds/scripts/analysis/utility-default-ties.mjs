#!/usr/bin/env node
/**
 * #2025 — (utility class, default rule) ties.
 *
 * Since #2017 a component DEFAULT rule is unscoped at (0,1,0), the weight of
 * an `origam--*` utility class. A utility the composables emit on the element
 * whose default rule declares the SAME property is then decided by stylesheet
 * order. This script finds those pairs by analysis of each SFC's template,
 * script and style (never of comments).
 *
 * A group can only tie when it travels by CLASS ALONE: every composable below
 * also returns an inline companion (`*Styles`) that beats any class, so a
 * component that binds both is safe. `text` has none (it is opted out per
 * component, `useSize(props, name, false)`); `p` / `m` gained theirs in #2025. The result is an
 * OVER-approximation (a modifier at (0,2,0) can still decide the value: OrigamStepper).
 *
 * Usage: node packages/ds/scripts/analysis/utility-default-ties.mjs [--json] [--self-check]
 */
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse, resolveSelector, isDefaultSelector } from '../guards/lib/unscoped-defaults.mjs'

const side = '(top|right|bottom|left|block|inline)(-(start|end))?'
const corner = '(top|bottom)-(left|right)|(start|end)-(start|end)'

/** utility group → composable result carrying it, its inline companion, and the properties it paints. */
export const UTILITY_CHANNELS = {
    p: { classVar: 'paddingClasses', stylesVar: 'paddingStyles', props: new RegExp(`^padding(-${side})?$`) },
    m: { classVar: 'marginClasses', stylesVar: 'marginStyles', props: new RegExp(`^margin(-${side})?$`) },
    text: { classVar: 'sizeClasses', props: /^font-size$/ },
    shadow: { classVar: 'elevationClasses', stylesVar: 'elevationStyles', props: /^box-shadow$/ },
    rounded: { classVar: 'roundedClasses', stylesVar: 'roundedStyles', props: new RegExp(`^border(-(${corner}))?-radius$`) },
    opacity: { classVar: 'opacityClasses', stylesVar: 'opacityStyles', props: /^opacity$/ },
    backdrop: { classVar: 'backdropClasses', stylesVar: 'backdropStyles', props: /^(-webkit-)?backdrop-filter$/ },
    border: { classVar: 'borderClasses', stylesVar: 'borderStyles', props: /^border(-(top|right|bottom|left|block|inline)(-(start|end))?)?-(width|style)$|^border$/ },
    bg: { classVar: 'backgroundColorClasses', stylesVar: 'backgroundColorStyles', props: /^background(-color)?$/ },
    bgColorProp: { classVar: 'colorClasses', stylesVar: 'colorStyles', props: /^background(-color)?$/ },
    color: { classVar: 'textColorClasses', stylesVar: 'textColorStyles', props: /^color$/ },
    colorProp: { classVar: 'colorClasses', stylesVar: 'colorStyles', props: /^color$/ }
}

const STYLE_RE = /^<style\b([^>]*)>([\s\S]*?)^<\/style>/gm
const TEMPLATE_RE = /^<template>([\s\S]*)^<\/template>/m
const SCRIPT_RE = /^<script\b[^>]*>([\s\S]*?)^<\/script>/gm

/** Default rules of one SFC: Map<selector class, Set<property>> (opaque `@include` ignored). */
export function defaultRuleProps (sfc) {
    const out = new Map()
    for (const m of sfc.matchAll(STYLE_RE)) {
        const visit = (node, sel, collect) => {
            for (const ch of node.children ?? []) {
                if (ch.type === 'rule') {
                    const resolved = resolveSelector(sel, ch.header)
                    const own = isDefaultSelector(resolved) ? out.get(resolved[0].slice(1)) ?? out.set(resolved[0].slice(1), new Set()).get(resolved[0].slice(1)) : null
                    // declarations of this rule: direct, and inside at-rules (@at-root :global(#{&}), @media…)
                    const gather = (n) => { for (const c of n.children ?? []) { if (c.type === 'decl') own?.add(c.header.split(':')[0].trim().toLowerCase()); else if (c.type === 'at') gather(c) } }
                    gather(ch)
                    visit(ch, resolved)
                } else if (ch.type === 'at') visit(ch, sel)
            }
        }
        visit(parse(m[2]), null)
    }
    return out
}

/** Names of `*Classes` identifiers reachable from `expr`, following script `const x = computed(...)` bodies. */
function reachable (expr, script) {
    const seen = new Set()
    const todo = [expr]
    while (todo.length) {
        const text = todo.pop()
        for (const [, id] of text.matchAll(/\b([a-zA-Z]+Classes)\b/g)) {
            if (seen.has(id)) continue
            seen.add(id)
            const def = script.match(new RegExp(`const\\s+${id}\\s*=([\\s\\S]*?)(?=\\n\\s*(?:const|function|watch|onMounted|defineExpose|provide)\\b|$)`))
            if (def) todo.push(def[1])
        }
        for (const [, lit] of text.matchAll(/['"`](origam-[a-z0-9_-]+)['"`]/g)) seen.add(`.${lit}`)
    }
    return seen
}

/** Opening tags of the template with their class expression text (static + bound). */
function* tags (template) {
    const re = /<([a-zA-Z][\w-]*)((?:\s+(?:"[^"]*"|'[^']*'|[^>"'])*)?)>/g
    for (const m of template.matchAll(re)) {
        const attrs = m[2]
        const cls = [...attrs.matchAll(/(?:^|\s)(?::class|v-bind:class|class)\s*=\s*("[^"]*"|'[^']*')/g)].map(x => x[1]).join(' ')
        const bound = [...attrs.matchAll(/(?:^|\s)v-bind\s*=\s*("[^"]*")|\bmerge-props\b|\bmergeProps\b/g)].length > 0
        if (cls) yield { tag: m[1], cls, bound }
    }
}

/** Pairs [{ element, group, property }] of one SFC. */
export function findTies (sfc) {
    const template = (sfc.match(TEMPLATE_RE) ?? ['', ''])[1]
    const script = [...sfc.matchAll(SCRIPT_RE)].map(m => m[1]).join('\n')
    const defaults = defaultRuleProps(sfc)
    const sizeOptsOut = /useSize\s*\([^()]*,[^()]*,\s*false\s*\)/.test(script)
    const pairs = []
    for (const { cls } of tags(template)) {
        const ids = reachable(cls, script)
        const elements = [...ids].filter(i => i.startsWith('.')).map(i => i.slice(1)).filter(c => defaults.has(c) && !c.includes('--'))
        for (const [group, { classVar, stylesVar, props }] of Object.entries(UTILITY_CHANNELS)) {
            if (!ids.has(classVar)) continue
            if (stylesVar && new RegExp(`\\b${stylesVar}\\b`).test(script)) continue
            if (group === 'text' && sizeOptsOut) continue
            for (const el of elements) for (const p of defaults.get(el)) if (props.test(p)) pairs.push({ element: el, group, property: p })
        }
    }
    const key = (p) => `${p.element}|${p.group}|${p.property}`
    return [...new Map(pairs.map(p => [key(p), p])).values()]
}

/*********************************************************
 * CLI + self-check
 ********************************************************/
const DS_SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../src/components')
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.vue') ? [path.join(d, e.name)] : [])

export function scan () {
    return walk(DS_SRC).flatMap(f => findTies(readFileSync(f, 'utf8')).map(p => ({ component: path.basename(f, '.vue'), ...p })))
}

function selfCheck () {
    const sfc = (script, style) => `<template>\n<div class="origam-x" :class="xClasses"></div>\n</template>\n<script setup lang="ts">\nconst xClasses = computed(() => ['origam-x', paddingClasses.value, elevationClasses.value])\n${script}\n</script>\n<style scoped lang="scss">\n${style}\n</style>\n`
    const dflt = '.origam-x { @at-root :global(#{&}) { padding-inline: 4px; box-shadow: none; } }'
    const key = (s) => findTies(s).map(p => `${p.group}:${p.property}`).sort().join()
    const checks = [
        ['class-only p and shadow tie', key(sfc('', dflt)), 'p:padding-inline,shadow:box-shadow'],
        ['an inline companion removes the tie', key(sfc('const s = elevationStyles', dflt)), 'p:padding-inline'],
        [':where() default is not a tie', key(sfc('', '.origam-x { :where(&) { padding-inline: 4px; } }')), ''],
        ['a modifier is not a default', key(sfc('', '.origam-x--m { padding-inline: 4px; }')), '']
    ]
    let bad = 0
    for (const [name, got, want] of checks) { const ok = got === want; if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ` — got "${got}", want "${want}"`}`) }
    process.exit(bad ? 1 : 0)
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    if (process.argv.includes('--self-check')) selfCheck()
    const pairs = scan()
    if (process.argv.includes('--json')) console.log(JSON.stringify(pairs, null, 1))
    else {
        const by = {}
        for (const p of pairs) by[p.group] = (by[p.group] ?? 0) + 1
        for (const p of pairs) console.log(`${p.component}\t${p.element}\t${p.group}\t${p.property}`)
        console.log(`\n${pairs.length} pair(s) over ${new Set(pairs.map(p => p.component)).size} component(s)`, by)
    }
}

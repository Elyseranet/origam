/**
 * Self-test for `unscoped-defaults.mjs`: recall on every shape of a scoped
 * default rule, precision on modifiers, wrapped rules and child-component overrides.
 */
import { findScopedDefaults } from './unscoped-defaults.mjs'

const sfc = (style, template = '<div class="origam-x"></div>', attrs = 'lang="scss" scoped') =>
    `<template>\n\t${template}\n</template>\n\n<style ${attrs}>\n${style}\n</style>\n`

const MUST_FLAG = [
    ['root rule', sfc('.origam-x { color: red; }')],
    ['BEM child nested', sfc('.origam-x { &__y { color: red; } }')],
    ['BEM child flat', sfc('.origam-x__y { color: red }')],
    ['custom property on the root', sfc('.origam-x { --origam-x---gap: 0; }')],
    ['decl-only mixin include', sfc('.origam-x { @include surface; }')],
    ['default under @media', sfc('.origam-x { @media (min-width: 1px) { &__y { color: red; } } }')],
    ['decl after a wrapped block', sfc('.origam-x { @at-root :global(#{&}) { a: 1; } color: red; }')],
    ['multi-line style tag', sfc('.origam-x { color: red; }', undefined, '\n\t\tlang="scss"\n\t\tscoped\n')]
]
const MUST_NOT_FLAG = [
    ['wrapped root', sfc('.origam-x { @at-root :global(#{&}) { color: red; } }')],
    ['modifier', sfc('.origam-x { @at-root :global(#{&}) { a: 1; } &--active { color: red; } }')],
    ['state pseudo', sfc('.origam-x { @at-root :global(#{&}) { a: 1; } &:hover { color: red; } }')],
    ['descendant combinator', sfc('.origam-x .origam-y { color: red; }', '<div class="origam-x"><i class="origam-y"></i></div>')],
    ['utility class', sfc('.origam--bg-primary { color: red; }')],
    ['class on a child component', sfc('.origam-x__close { padding: 4px; }', '<div class="origam-x"><origam-btn class="origam-x__close"/></div>')],
    ['Sass variable only', sfc('.origam-x { $gap: 4px; @at-root :global(#{&}) { gap: $gap; } }')],
    ['unscoped style block', sfc('.origam-x { color: red; }', undefined, 'lang="scss"')],
    ['braces inside interpolation and strings', sfc('.origam-x { @at-root :global(#{&}) { content: "{"; } &--#{$v} { a: 1; } }')]
]

let failures = 0
console.log('─'.repeat(70) + '\nSelf-test: unscoped-defaults\n' + '─'.repeat(70))
for (const [label, code] of MUST_FLAG) {
    if (findScopedDefaults(code).length === 0) { console.log(`  FAIL  ${label} — missed`); failures++ } else console.log(`  ok    ${label}`)
}
for (const [label, code] of MUST_NOT_FLAG) {
    if (findScopedDefaults(code).length > 0) { console.log(`  FAIL  ${label} — falsely flagged`); failures++ } else console.log(`  ok    ${label}`)
}
if (failures) { console.log(`FAIL — ${failures} case(s).`); process.exit(1) }
console.log(`PASS — ${MUST_FLAG.length + MUST_NOT_FLAG.length} cases (${MUST_FLAG.length} recall, ${MUST_NOT_FLAG.length} precision).`)

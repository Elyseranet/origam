/**
 * type-consumers.mjs — which component props use each type or enum (#2125).
 *
 * The names written in a prop type are followed through type aliases, so an enum reached by
 * `TDirection = `${DIRECTION}`` counts. Interfaces are not entered: a prop typed `IFoo` uses `IFoo`, not its members.
 */

import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
/** @type {import('typescript')} */
const ts = require('typescript')

const namesIn = (text) => text
    .replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')
    .replace(/'[^']*'|"[^"]*"/g, '')
    .match(/\b[A-Z]\w*\b/g) ?? []

/**
 * @param {{ slug: string, name: string, props: { name: string, type: { label: string } }[] }[]} components
 * @param {Map<string, import('typescript').Node>} declarations interfaces and type aliases by name
 * @returns {Map<string, { slug: string, name: string, propName: string | null }[]>} type or enum name → one consumer per
 * component, `propName` null when more than one of its props uses it.
 */
export function computePropTypeConsumers (components, declarations) {
    const result = new Map()
    for (const component of [...components].sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
        // Sorted: the checker's property order depends on what it resolved before, and positions must not.
        for (const prop of [...component.props].sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
            const names = new Set(namesIn(prop.type.label))
            // A Set visits what is added during its own iteration: this is the alias closure.
            for (const name of names) {
                const decl = declarations.get(name)
                if (decl && ts.isTypeAliasDeclaration(decl)) for (const next of namesIn(decl.type.getText())) names.add(next)
            }
            for (const name of names) {
                if (!result.has(name)) result.set(name, [])
                const found = result.get(name)
                // Components are walked one at a time: this one can only be the last entry.
                if (found.at(-1)?.slug === component.slug) found.at(-1).propName = null
                else found.push({ slug: component.slug, name: component.name, propName: prop.name })
            }
        }
    }
    return result
}

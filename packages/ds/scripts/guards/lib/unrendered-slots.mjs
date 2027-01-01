/*
 * Detector: a slot declared by the component's `defineSlots<I…Slots>()` type that
 * the component never renders (#2109). A template `<slot name>` counts, as does a
 * call `slots.x()` / `slots['x']()` (render functions). A
 * component with a dynamic `<slot :name>` is skipped: any name may come out of it.
 */
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

export function slotsByInterface (ts, program, files) {
    const checker = program.getTypeChecker()
    const out = new Map()
    for (const file of files) {
        ts.forEachChild(program.getSourceFile(file), node => {
            if (!ts.isInterfaceDeclaration(node) || !/Slots$/.test(node.name.text)) return
            const type = checker.getDeclaredTypeOfSymbol(checker.getSymbolAtLocation(node.name))
            out.set(node.name.text, checker.getPropertiesOfType(type).map(p => p.name))
        })
    }
    return out
}

export function unrenderedSlots (source, byInterface) {
    const sfc = require('@vue/compiler-sfc')
    const dom = require('@vue/compiler-dom')
    const declared = byInterface.get(/defineSlots<(I\w+)>/.exec(source)?.[1])
    const template = sfc.parse(source).descriptor.template
    if (!declared || !template) return []

    const rendered = new Set()
    let dynamic = false
    const walk = node => {
        if (node.type === 1 && node.tag === 'slot') {
            const name = node.props.find(p => p.name === 'name' || (p.name === 'bind' && p.arg?.content === 'name'))
            if (!name) rendered.add('default')
            else if (name.type === 6) rendered.add(name.value.content)
            else dynamic = true
        }
        node.children?.forEach(walk)
        node.branches?.forEach(walk)
    }
    walk(dom.parse(template.content))
    if (dynamic) return []

    /* A call renders; a bare read (`slots.x ? …`) does not — that is how `configExtra` hid. */
    const read = name => new RegExp(`slots(\\??\\.${name}|\\[['"\`]${name.replace('.', '\\.')}['"\`]\\])(\\?\\.)?\\(`, 'i').test(source)
    return declared.filter(name => !rendered.has(name) && !read(name))
}

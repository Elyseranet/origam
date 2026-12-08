// #1849 — la prop `variant` accepte les noms declares par le projet via
// `IOrigamVariantRegistry` et refuse tout autre nom. Mesure le type
// RESOLU par le compilateur TypeScript, pas le texte source.
import { describe, expect, it } from 'vitest'
import ts from 'typescript'
import { resolve } from 'node:path'

const fixture = resolve(__dirname, './fixtures/variant-registry.fixture.ts')

describe('variant registry typing (#1849)', () => {
    it('accepte un preset augmente et une valeur native, refuse un nom inconnu', () => {
        const program = ts.createProgram([fixture], {
            strict: true,
            noEmit: true,
            skipLibCheck: true,
            moduleResolution: ts.ModuleResolutionKind.Bundler,
            module: ts.ModuleKind.ESNext,
            target: ts.ScriptTarget.ESNext
        })
        const diagnostics = ts.getPreEmitDiagnostics(program, program.getSourceFile(fixture))
        const messages = diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n'))
        expect(messages).toEqual([])
    }, 60_000)
})

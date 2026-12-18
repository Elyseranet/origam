// @vitest-environment node
/*********************************************************
 * #2017 — every DS stylesheet sits in the `origam` cascade layer
 *
 * In Nuxt `lite` the DS component CSS is injected AFTER the app's, so an app
 * override of equal specificity lost by source order. A layered rule loses to
 * any unlayered rule whatever the order: this spec keeps a new SFC `<style>`
 * block, or the utility / ripple sheets, from escaping the layer.
 ********************************************************/
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const SRC = resolve(dirname(fileURLToPath(import.meta.url)), '../../../ds/src')
const STYLE_BLOCK = /^<style\b[^>]*>([\s\S]*?)<\/style>/gm
const MODULE_RULE = /^\s*@(use|forward|import)\b[^;]*;\s*$/
const LAYER_OPEN = /^\s*@layer origam \{\s*$/

const walk = (dir: string): string[] => readdirSync(dir, {withFileTypes: true})
    .flatMap((e) => e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith('.vue') ? [join(dir, e.name)] : [])

/** First statement after the module rules must open the layer, and the block must end by closing it. */
const isLayered = (body: string): boolean => {
    const lines = body.split('\n').filter((l) => l.trim() !== '' && !MODULE_RULE.test(l))
    return LAYER_OPEN.test(lines[0] ?? '') && lines.at(-1)?.trim() === '}'
}

describe('#2017 — DS CSS in the `origam` layer', () => {
    it('every <style> block of every DS SFC opens with `@layer origam {`', () => {
        const blocks = walk(resolve(SRC, 'components'))
            .flatMap((file) => [...readFileSync(file, 'utf8').matchAll(STYLE_BLOCK)].map((m) => ({file: relative(SRC, file), body: m[1]})))
        expect(blocks.length).toBeGreaterThan(200)
        expect(blocks.filter((b) => !isLayered(b.body)).map((b) => b.file)).toEqual([])
    })

    it.each([
        'assets/css/tokens/origam-utilities.css',
        'assets/scss/tokens/_origam-utilities.scss',
        'assets/scss/_ripple.scss'
    ])('%s is wrapped in `@layer origam`', (sheet) => {
        expect(readFileSync(resolve(SRC, sheet), 'utf8')).toMatch(/^@layer origam \{$/m)
    })

    it('the token sheets stay UNLAYERED (their specificity tables, #807 / #871 / #1102, are unchanged)', () => {
        for (const sheet of ['primitive.css', 'light.css', 'dark.css']) {
            expect(readFileSync(resolve(SRC, 'assets/css/tokens', sheet), 'utf8')).not.toMatch(/@layer/)
        }
    })

    it('the compiled main.css carries the utilities inside the layer', () => {
        const css = readFileSync(resolve(SRC, 'assets/css/main.css'), 'utf8')
        expect(css).toMatch(/@layer origam\{\.origam--color-primary/)
    })
})

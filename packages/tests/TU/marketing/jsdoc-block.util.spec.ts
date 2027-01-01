/**
 * jsdoc-block.util.spec.ts — the parser of the DS block-banner JSDoc (#602), fed with the REAL banners of the design system.
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

import { jsDocLede, parseJsDocBlock } from '~/utils/jsdoc-block.util'

const DS_COMPOSABLES = resolve(__dirname, '../../../ds/src/composables')

/** The comment block sitting right above `export function <name>` in a DS file. */
function bannerOf (file: string, name: string): string {
    const text = readFileSync(resolve(DS_COMPOSABLES, file), 'utf8')
    const at = text.search(new RegExp(`^export (async )?function ${name}\\b`, 'm'))
    const end = text.lastIndexOf('*/', at) + 2
    return text.slice(text.lastIndexOf('/*', end), end)
}

describe('parseJsDocBlock', () => {
    it('reads a name + @description + @example banner without the asterisk row or the name', () => {
        const block = parseJsDocBlock(bannerOf('Snackbar/snackbar-group.composable.ts', 'useSnackbarGroup'))
        expect(block.description).not.toMatch(/\*{3,}/)
        expect(block.description).not.toMatch(/^useSnackbarGroup/)
        expect(jsDocLede(block.description)).toMatch(/^Public API of the snackbar stack/)
        expect(block.description).toContain('same reactive reference')
        expect(block.examples.length).toBeGreaterThanOrEqual(1)
        expect(block.examples[0].lang).toBe('ts')
        expect(block.examples[0].code).toContain("import { useSnackbarGroup } from 'origam/composables'")
        expect(block.examples[0].code).not.toContain('```')
    })

    it('reads a plain /** */ block, joining wrapped lines into paragraphs', () => {
        const block = parseJsDocBlock(bannerOf('Calendar/calendar.composable.ts', 'useCalendar'))
        const lede = jsDocLede(block.description)
        expect(lede).toMatch(/^Stateless calendar engine for `<OrigamCalendar>`/)
        expect(lede).not.toContain('\n')
        expect(block.examples.length).toBeGreaterThan(0)
    })

    it('does not mistake a markdown heading or a fence for a tag', () => {
        const raw = '/**\n * Lede.\n *\n * @description\n * # Heading\n * @example\n * ```ts\n * // @scope not a tag\n * const x = 1\n * ```\n */'
        const block = parseJsDocBlock(raw)
        expect(block.description).toBe('# Heading')
        expect(block.examples).toEqual([{ title: '', code: '// @scope not a tag\nconst x = 1', lang: 'ts' }])
    })

    it('uses the untagged prose when there is no @description, and drops a lone-identifier title', () => {
        expect(parseJsDocBlock('/***\n * useThing\n *\n * Does a thing.\n ***/').description).toBe('Does a thing.')
    })

    it('keeps an example title and returns nothing for an empty block', () => {
        const block = parseJsDocBlock('/**\n * @example Basic\n * ```ts\n * go()\n * ```\n */')
        expect(block.examples[0].title).toBe('Basic')
        expect(parseJsDocBlock('/** */')).toEqual({ description: '', examples: [], params: {}, returns: '' })
    })
})

describe('jsDocLede', () => {
    it('is the first paragraph, and never a code fence', () => {
        expect(jsDocLede('One.\n\nTwo.')).toBe('One.')
        expect(jsDocLede('```ts\nx\n```')).toBe('')
    })
})

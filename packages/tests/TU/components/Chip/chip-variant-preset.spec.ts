/*
 * #1116 — la table de presets de Chip et la facon dont le composant l'ecrit.
 * On lit le texte de la regle emise par `useStyle`, jamais `getComputedStyle`
 * (CLAUDE.md #398). Le rendu : `e2e-bench/chip-variant.spec.ts`.
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import OrigamChip from '@origam/components/Chip/OrigamChip.vue'
import { CHIP_VARIANT_PRESETS, VARIANT_PRESETS, VARIANT_PROP_KEY } from '@origam/consts'
import { createOrigam } from '@origam/origam'

import type { IOrigamTheme } from '@origam/interfaces'

function render (props: Record<string, unknown>, theme?: Partial<IOrigamTheme>) {
    const wrapper = mount(OrigamChip, {
        props: { text: 'x', ...props },
        global: { plugins: [createOrigam({ themes: theme ? [theme as IOrigamTheme] : [] })] }
    })

    return { wrapper, css: (wrapper.vm as unknown as { css: string }).css }
}

describe('origam-chip — la table livree', () => {
    it('est enregistree, couvre les 5 variants et ne pose jamais `variant`', () => {
        expect(VARIANT_PRESETS['origam-chip']).toBe(CHIP_VARIANT_PRESETS)
        expect(Object.keys(CHIP_VARIANT_PRESETS).sort()).toEqual(['flat', 'outlined', 'status', 'text', 'tonal'])

        for (const preset of Object.values(CHIP_VARIANT_PRESETS)) expect(Object.keys(preset)).not.toContain(VARIANT_PROP_KEY)
    })
})

describe('OrigamChip — variant', () => {
    it('sans variant, ni classe ni propriete de preset', () => {
        const { wrapper, css } = render({ color: 'success' })

        expect(wrapper.classes().join(' ')).not.toContain('--variant-')
        expect(css).not.toContain('---preset-')
    })

    it('un preset s\'ecrit dans `--origam-chip---preset-*`', () => {
        const { wrapper, css } = render({ variant: 'status' })

        expect(wrapper.classes()).toContain('origam-chip--variant-status')
        expect(css).toContain('--origam-chip---preset-font-family: var(--origam-font__family---mono, monospace)')
        expect(css).toContain('--origam-chip---preset-font-size: ')
        expect(css).toContain('--origam-chip---preset-letter-spacing: ')
        expect(css).toContain('--origam-chip---preset-text-transform: uppercase')
    })

    it('`tonal` peint le fond de l\'intention au rang du preset, le texte suit la prop `color`', () => {
        const { css } = render({ variant: 'tonal', color: 'success' })

        expect(css).toContain('--origam-chip---preset-background-color: var(--origam-color__feedback--success---bgSubtle)')
        expect(css).toMatch(/[{;]\s*color: var\(--origam-color__feedback--success---fgSubtle\)/)
        expect(css).not.toMatch(/[{;]\s*background-color:/)
    })

    it('une prop explicite bat le preset', () => {
        expect(render({ variant: 'status', textTransform: 'lowercase' }).css).toContain('--origam-chip---text-transform: lowercase')

        const { css } = render({ variant: 'text', bgColor: 'rgb(255, 0, 0)' })

        expect(css).toMatch(/[{;]\s*background-color: rgb\(255, 0, 0\)/)
        expect(css).not.toContain('--origam-chip---preset-background-color')
    })

    it('un theme bat le preset par `components`, et le reecrit par `variants`', () => {
        expect(render({ variant: 'text' }, { components: { 'origam-chip': { bgColor: 'rgb(0, 0, 255)' } } }).css).toContain('rgb(0, 0, 255)')

        const { css } = render({ variant: 'status' }, { variants: { 'origam-chip': { status: { textTransform: 'capitalize' } } } })

        expect(css).toContain('--origam-chip---preset-text-transform: capitalize')
        expect(css).toContain('--origam-chip---preset-font-family: ')
    })

    it('chaque propriete qu\'un preset peut ecrire et que le chip peint est lue par son CSS', () => {
        const source = readFileSync(resolve(__dirname, '../../../../ds/src/components/Chip/OrigamChip.vue'), 'utf8')

        for (const property of ['background-color', 'color', 'border-width', 'border-style', 'border-color', 'font-weight', 'font-family', 'font-size', 'letter-spacing', 'text-transform']) {
            expect(source, property).toContain(`var(--origam-chip---preset-${property}`)
            expect(source, property).toContain(`--origam-chip---preset-${property}: initial`)
        }
    })
})

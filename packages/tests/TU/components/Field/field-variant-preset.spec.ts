/*
 * #1011 — la table de presets de Field et la facon dont le composant l'ecrit.
 * On lit le texte de la regle emise par `useStyle`, jamais `getComputedStyle`
 * (CLAUDE.md #398). Le rendu : `e2e-bench/field-variant-preset.spec.ts`.
 */
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import OrigamField from '@origam/components/Field/OrigamField.vue'
import OrigamLabel from '@origam/components/Label/OrigamLabel.vue'
import OrigamTextField from '@origam/components/TextField/OrigamTextField.vue'
import { FIELD_VARIANT_PRESETS, VARIANT_PRESETS, VARIANT_PROP_KEY } from '@origam/consts'
import { VARIANT_INPUT } from '@origam/enums'
import { createOrigam } from '@origam/origam'

import type { IOrigamTheme } from '@origam/interfaces'

function render (props: Record<string, unknown>, theme?: Partial<IOrigamTheme>) {
    const wrapper = mount(OrigamField, {
        props: { label: 'x', ...props },
        global: { plugins: [createOrigam({ themes: theme ? [theme as IOrigamTheme] : [] })] }
    })

    return { wrapper, css: (wrapper.vm as unknown as { css: string }).css }
}

const PRESET_BG = '--origam-field---preset-background-color'
const PRESET_RADIUS = '--origam-field---preset-border-radius'
const PRESET_SHADOW = '--origam-field---preset-box-shadow'

describe('origam-field — la table livree', () => {
    it('est enregistree, couvre chaque VARIANT_INPUT et ne pose jamais `variant`', () => {
        expect(VARIANT_PRESETS['origam-field']).toBe(FIELD_VARIANT_PRESETS)
        expect(Object.keys(FIELD_VARIANT_PRESETS).sort()).toEqual(Object.values(VARIANT_INPUT).sort())

        for (const preset of Object.values(FIELD_VARIANT_PRESETS)) expect(Object.keys(preset)).not.toContain(VARIANT_PROP_KEY)
    })
})

describe('OrigamField — variant', () => {
    it('ecrit chaque valeur verbatim dans sa propriete `preset-*`', () => {
        expect(render({}).css).toContain(`${PRESET_BG}: ${FIELD_VARIANT_PRESETS.outlined.bgColor}`)
        expect(render({ variant: 'filled' }).css).toContain(`${PRESET_BG}: ${FIELD_VARIANT_PRESETS.filled.bgColor}`)
        expect(render({ variant: 'filled' }).css).toContain(`${PRESET_RADIUS}: ${FIELD_VARIANT_PRESETS.filled.rounded}`)
        expect(render({ variant: 'solo' }).css).toContain(`${PRESET_SHADOW}: ${FIELD_VARIANT_PRESETS.solo.elevation}`)
    })

    it('`filled` ne reecrit pas `--origam-field---border-radius`, dont son rayon derive', () => {
        expect(render({ variant: 'filled' }).css).not.toMatch(/[{;]\s*--origam-field---border-radius:/)
        expect(render({ variant: 'filled', rounded: 'lg' }).css).toMatch(/[{;]\s*--origam-field---border-radius:/)
    })

    it('le fond du preset n\'est ni relaye au label, ni annonce par `--has-background`', () => {
        const { wrapper } = render({ variant: 'filled' })

        expect(wrapper.classes()).not.toContain('origam-field--has-background')
        for (const label of wrapper.findAllComponents(OrigamLabel)) expect(label.props('bgColor')).toBeFalsy()
        expect(render({ bgColor: 'rgb(1, 2, 3)' }).wrapper.classes()).toContain('origam-field--has-background')
    })

    it('une prop explicite bat le preset', () => {
        const filled = render({ variant: 'filled', bgColor: 'rgb(1, 2, 3)', rounded: 'lg' }).css

        expect(filled).toMatch(/[{;]\s*background-color: rgb\(1, 2, 3\)/)
        expect(filled).not.toContain(PRESET_BG)
        expect(filled).not.toContain(PRESET_RADIUS)
        expect(render({ variant: 'solo', elevation: 'lg' }).css).not.toContain(PRESET_SHADOW)
    })

    it('un theme bat le preset par `components`, et le reecrit par `variants`', () => {
        expect(render({ variant: 'filled' }, { components: { 'origam-field': { bgColor: 'rgb(0, 0, 255)' } } }).css).toMatch(/[{;]\s*background-color: rgb\(0, 0, 255\)/)

        const { css } = render({ variant: 'filled' }, { variants: { 'origam-field': { filled: { bgColor: 'rgb(0, 255, 0)' } } } })

        expect(css).toContain(`${PRESET_BG}: rgb(0, 255, 0)`)
        expect(css).toContain(PRESET_RADIUS)
    })

    it('un descendant relaie son `variant` et herite du preset', () => {
        const wrapper = mount(OrigamTextField, { props: { variant: 'solo' }, global: { plugins: [createOrigam({ themes: [] })] } })

        expect((wrapper.findComponent(OrigamField).vm as unknown as { css: string }).css).toContain(PRESET_SHADOW)
    })
})

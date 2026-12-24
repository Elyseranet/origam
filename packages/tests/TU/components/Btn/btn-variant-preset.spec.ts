/*
 * #1027 — les tables de presets livrees de Btn et BtnGroup, et la facon dont le
 * composant les ecrit. `variant-preset-resolver.spec.ts` couvre le mecanisme.
 *
 * On lit le texte de la regle emise par `useStyle`, jamais `getComputedStyle`
 * (CLAUDE.md #398). Le rendu : `e2e-bench/btn.spec.ts`, `audit:btn-preset`.
 */
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import OrigamBtn from '@origam/components/Btn/OrigamBtn.vue'
import OrigamBtnGroup from '@origam/components/Btn/OrigamBtnGroup.vue'
import { BTN_GROUP_VARIANT_PRESETS, BTN_VARIANT_PRESETS, VARIANT_PRESETS, VARIANT_PROP_KEY } from '@origam/consts'
import { createOrigam } from '@origam/origam'

import type { IOrigamTheme } from '@origam/interfaces'

const VARIANTS = ['flat', 'text', 'elevated', 'tonal', 'outlined', 'plain', 'ghost']

const TABLES = { 'origam-btn': BTN_VARIANT_PRESETS, 'origam-btn-group': BTN_GROUP_VARIANT_PRESETS }

function css (component: typeof OrigamBtn | typeof OrigamBtnGroup, props: Record<string, unknown>, theme?: Partial<IOrigamTheme>): string {
    const wrapper = mount(component as typeof OrigamBtn, {
        props,
        global: { plugins: [createOrigam({ themes: theme ? [theme as IOrigamTheme] : [] })] }
    })

    return (wrapper.vm as unknown as { css: string }).css
}

describe.each(Object.entries(TABLES))('%s — la table livree', (name, table) => {
    it('est enregistree et couvre les 7 variants', () => {
        expect(VARIANT_PRESETS[name]).toBe(table)
        expect(Object.keys(table).sort()).toEqual([...VARIANTS].sort())
    })

    it('ne pose jamais `variant`, et chaque jeton porte un repli', () => {
        for (const [variant, preset] of Object.entries(table)) {
            expect(Object.keys(preset), variant).not.toContain(VARIANT_PROP_KEY)

            for (const value of Object.values(preset)) {
                expect(String(value), variant).toMatch(/^(transparent$|var\(--origam-btn[^,]+,.+\)( solid)?$)/)
            }
        }
    })
})

describe('OrigamBtn — un preset s\'ecrit dans `--origam-btn---preset-*`, une prop en direct', () => {
    it('sans theme, `outlined` pose fond, bordure et compensation', () => {
        const text = css(OrigamBtn, { variant: 'outlined' })

        expect(text).toContain('--origam-btn---preset-background-color: var(--origam-btn---background-color-outlined-state, transparent)')
        expect(text).toContain('--origam-btn---preset-border-width: var(--origam-btn---border-width-outlined,1px)')
        expect(text).toContain('--origam-btn---border-compensation: ')
        expect(text).not.toMatch(/[{;]\s*background-color:/)
    })

    it('un bgColor explicite prend la declaration directe et ecarte le preset', () => {
        const text = css(OrigamBtn, { variant: 'outlined', bgColor: 'rgb(255, 0, 0)' })

        expect(text).toMatch(/[{;]\s*background-color: rgb\(255, 0, 0\)/)
        expect(text).not.toContain('--origam-btn---preset-background-color')
    })

    it('un theme bat le preset par `components`', () => {
        const text = css(OrigamBtn, { variant: 'outlined' }, { components: { 'origam-btn': { bgColor: 'rgb(0, 0, 255)' } } })

        expect(text).toMatch(/[{;]\s*background-color: rgb\(0, 0, 255\)/)
    })

    it('un theme reecrit le preset par `variants`', () => {
        const text = css(OrigamBtn, { variant: 'plain' }, { variants: { 'origam-btn': { plain: { opacity: 0.2 } } } })

        expect(text).toContain('--origam-btn---preset-opacity: 0.2')
        expect(text).toContain('--origam-btn---preset-background-color: transparent')
    })

    it('la couleur du preset ne verrouille pas `v-contrast`, celle de l\'appelant si', () => {
        const lock = (props: Record<string, unknown>) => mount(OrigamBtn, { props, global: { plugins: [createOrigam()] } }).attributes('data-origam-color-locked')

        expect(lock({ variant: 'ghost' })).toBeUndefined()
        expect(lock({ variant: 'ghost', color: 'primary' })).toBeDefined()
    })
})

describe('OrigamBtnGroup', () => {
    it('peint son preset sur la racine, et un bgColor explicite le bat', () => {
        expect(css(OrigamBtnGroup, { variant: 'tonal' })).toContain('--origam-btn-group---preset-background-color: ')
        expect(css(OrigamBtnGroup, { variant: 'tonal', bgColor: 'rgb(255, 0, 0)' })).toMatch(/[{;]\s*background-color: rgb\(255, 0, 0\)/)
    })
})

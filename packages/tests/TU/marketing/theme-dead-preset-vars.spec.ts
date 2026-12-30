/**
 * #1017 — a theme must not declare a component token that only a variant
 * preset reads, while also setting the prop that beats that preset.
 *
 * `components['origam-btn'].elevation` outranks the preset's `elevation`, so
 * `--origam-btn---box-shadow-elevated` in the same theme is never read.
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

import { BTN_BORDER_COMPENSATION } from '../../../ds/src/consts/Btn/btn.const'
import { VARIANT_PRESETS } from '../../../ds/src/consts/Commons/variant-preset.const'
import { activeDefaultsFor } from '../../../ds/src/origam-core'
import { origamTheme } from '../../../ds/src/themes/origam.theme'

import { appleThemes } from '../../../marketing/src/themes/apple.theme'
import { cartoonThemes } from '../../../marketing/src/themes/cartoon.theme'
import { ecomThemes } from '../../../marketing/src/themes/ecom.theme'
import { editorialThemes } from '../../../marketing/src/themes/editorial.theme'
import { ensoThemes } from '../../../marketing/src/themes/enso.theme'
import { geekThemes } from '../../../marketing/src/themes/geek.theme'
import { glassThemes } from '../../../marketing/src/themes/glass.theme'
import { materialThemes } from '../../../marketing/src/themes/material.theme'
import { origamThemes } from '../../../marketing/src/themes/origam.theme'

// Dead today, kept until the owner decides what the brand wants (#1017). Shrinks only.
const PENDING = [
    'apple --origam-btn---box-shadow-elevated',
    'apple --origam-btn---box-shadow-ghost',
    'apple --origam-btn---box-shadow-tonal-active',
    'cartoon --origam-btn---box-shadow-elevated',
    'cartoon --origam-btn---box-shadow-ghost',
    'cartoon --origam-chip---border-width-outlined',
    'ecom --origam-btn---box-shadow-elevated',
    'ecom --origam-btn---box-shadow-ghost',
    'geek --origam-btn---box-shadow-elevated',
    'glass --origam-btn---box-shadow-elevated',
    'glass --origam-btn---box-shadow-ghost',
    'material --origam-btn---box-shadow-elevated',
    'material --origam-btn---box-shadow-ghost',
    'origam --origam-chip---border-width-outlined'
]

const COMPONENTS: Record<string, string> = {
    'origam-blockquote': 'Blockquote/OrigamBlockquote.vue',
    'origam-btn': 'Btn/OrigamBtn.vue',
    'origam-btn-group': 'Btn/OrigamBtnGroup.vue',
    'origam-field': 'Field/OrigamField.vue',
    'origam-kbd': 'Kbd/OrigamKbd.vue'
}

const READ = /var\(\s*(--origam-[\w-]+)/g
const names = (text: string) => [...text.matchAll(READ)].map((match) => match[1])

const sources = Object.values(COMPONENTS).map((file) => readFileSync(resolve(__dirname, '../../../ds/src/components', file), 'utf8')).join('\n')
// `--x-state: var(--y, …)` only feeds a preset value: `--y` is read through `--x-state`.
const relays = [...sources.matchAll(/(--origam-[\w-]+-state):\s*var\(\s*(--origam-[\w-]+)/g)]
const readByCss = new Set([
    ...names(sources.replace(/--origam-[\w-]+-state:\s*var\(\s*--origam-[\w-]+/g, '')),
    ...names(Object.values(BTN_BORDER_COMPENSATION).join(' '))
])

/** token -> the `component.prop` presets that are its only readers */
const presetReaders = new Map<string, Set<string>>()
for (const [component, table] of Object.entries(VARIANT_PRESETS)) {
    for (const preset of Object.values(table)) {
        for (const [prop, value] of Object.entries(preset)) {
            const direct = names(String(value))
            const relayed = relays.filter(([, state]) => direct.includes(state)).map(([, , token]) => token)
            for (const token of [...direct, ...relayed]) {
                if (readByCss.has(token)) continue
                presetReaders.set(token, (presetReaders.get(token) ?? new Set()).add(`${component}.${prop}`))
            }
        }
    }
}

describe('#1017 — no theme token is left dead behind a variant preset', () => {
    it('lists exactly the pending cases', () => {
        const brands = [appleThemes, cartoonThemes, ecomThemes, editorialThemes, ensoThemes, geekThemes, glassThemes, materialThemes, origamThemes].flat()
        const dead = new Set<string>()

        for (const theme of brands) {
            const defaults = activeDefaultsFor([...origamTheme, ...brands], theme.name!, theme.mode as 'light' | 'dark')
            for (const token of Object.keys(theme.cssVars ?? {})) {
                const readers = presetReaders.get(token)
                const beaten = readers && [...readers].every((reader) => {
                    const [component, prop] = reader.split('.')
                    return defaults[component]?.[prop] !== undefined
                })
                if (beaten) dead.add(`${theme.name} ${token}`)
            }
        }

        expect([...dead].sort()).toEqual(PENDING)
    })
})

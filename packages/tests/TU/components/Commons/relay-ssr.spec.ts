/**
 * #1239 — props relayed to an inner component must be present in the SERVER
 * markup, not only after mount. Measured on the marketing production build:
 * OrigamSwitch (`density`), OrigamAppBar (`border`/`rounded`) and the checkbox /
 * radio family relayed through a template ref (undefined at SSR).
 */
import { renderToString } from '@vue/server-renderer'
import { createSSRApp, h } from 'vue'
import { describe, expect, it } from 'vitest'

import { OrigamAppBar, OrigamBtnToggle, OrigamCheckbox, OrigamRadioBtn, OrigamSwitch } from '@origam/components'
import { createOrigam } from '@origam/origam'
import { origamTheme } from '@origam/themes'

const render = async (tree: () => ReturnType<typeof h>) => {
    const app = createSSRApp({ render: tree })

    app.use(createOrigam({ themes: origamTheme, ssr: true }))

    return renderToString(app)
}

describe('template-ref relay — SSR markup carries the relayed props (#1239)', () => {
    it('switch: density reaches the inner input', async () => {
        expect(await render(() => h(OrigamSwitch, { density: 'compact' }))).toContain('origam-input--density-compact')
    })

    it('checkbox: density reaches the inner input', async () => {
        expect(await render(() => h(OrigamCheckbox, { density: 'compact' }))).toContain('origam-input--density-compact')
    })

    it('app-bar: border and rounded reach the inner toolbar', async () => {
        const html = await render(() => h(OrigamAppBar, { border: 'thin', rounded: 'lg' }))

        expect(html).toContain('origam-toolbar--border')
        expect(html).toContain('origam--rounded-lg')
    })

    it('btn-toggle: variant reaches the inner btn-group', async () => {
        expect(await render(() => h(OrigamBtnToggle, { variant: 'outlined' }))).toContain('origam-btn-group--variant-outlined')
    })

    it('radio-btn: color reaches the inner selection control', async () => {
        expect(await render(() => h(OrigamRadioBtn, { color: 'primary', modelValue: 'a', value: 'a' }))).toContain('origam--color-primary')
    })
})

// #1127 — the segmented look is read from the native inputs: the server markup alone must carry it.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { describe, expect, it } from 'vitest'

import { OrigamRadioGroup } from '@origam/components'
import { createOrigam } from '@origam/origam'

const ITEMS = [ { value: 'a', label: 'A' }, { value: 'b', label: 'B' } ]

const COMPONENTS = resolve(__dirname, '../../../../ds/src/components/Radio')
const stylesOf = (file: string) => readFileSync(resolve(COMPONENTS, file), 'utf-8').split('<style').slice(1).join()

const render = async (props: Record<string, unknown>) => {
    const app = createSSRApp({ render: () => h(OrigamRadioGroup, { items: ITEMS, modelValue: 'b', ...props }) })
    app.use(createOrigam())
    const host = document.createElement('div')
    host.innerHTML = await renderToString(app)

    return host
}

describe('OrigamRadioGroup segmented (#1127) — SSR', () => {
    it('renders native radios sharing one name, the selected one `checked`', async () => {
        const host = await render({ segmented: true })
        const inputs = [ ...host.querySelectorAll<HTMLInputElement>('input[type="radio"]') ]

        expect(host.querySelector('.origam-radio-group--segmented')).not.toBeNull()
        expect(inputs.map(i => i.hasAttribute('checked'))).toEqual([ false, true ])
        expect(new Set(inputs.map(i => i.name)).size).toBe(1)
        expect(inputs.map(i => host.querySelector(`label[for="${i.id}"]`)?.textContent?.trim())).toEqual([ 'A', 'B' ])
    })

    it('adds no class when `segmented` is not set', async () => {
        const host = await render({})

        expect(host.querySelector('.origam-radio-group--segmented')).toBeNull()
    })

    it('a plain group does not carry the segmented styles, a segmented one renders the component that does (#2081)', async () => {
        const rendered = async (segmented: boolean) => {
            const app = createSSRApp({ render: () => h(OrigamRadioGroup, { items: ITEMS, segmented }) })
            const names = new Set<string | undefined>()

            app.use(createOrigam())
            app.mixin({ created () { names.add(this.$options.__name) } })
            await renderToString(app)

            return names
        }

        expect(stylesOf('OrigamRadioGroup.vue')).not.toContain('segmented')
        expect(stylesOf('OrigamRadioGroupSegmented.vue')).toContain('forced-colors')
        expect(await rendered(false)).not.toContain('OrigamRadioGroupSegmented')
        expect(await rendered(true)).toContain('OrigamRadioGroupSegmented')
    })
})

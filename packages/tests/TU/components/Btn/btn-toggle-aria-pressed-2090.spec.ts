/**
 * #2090 — a button of an OrigamBtnToggle showed its selection by colour only.
 * It now announces it through `aria-pressed`; nothing else that renders an OrigamBtn does.
 */
import { renderToString } from '@vue/server-renderer'
import { mount } from '@vue/test-utils'
import { createSSRApp, nextTick, ref } from 'vue'
import { describe, expect, it } from 'vitest'

import { OrigamBottomNav, OrigamBtn, OrigamBtnGroup, OrigamBtnToggle } from '@origam/components'
import { createOrigam } from '@origam/origam'

const components = { OrigamBottomNav, OrigamBtn, OrigamBtnGroup, OrigamBtnToggle }
const VALUES = '<origam-btn value="a">A</origam-btn><origam-btn value="b">B</origam-btn>'
const NO_VALUES = '<origam-btn>A</origam-btn><origam-btn>B</origam-btn>'

const render = (template: string) => mount({ components, template }, { global: { plugins: [createOrigam()] } })
const pressed = (root: ParentNode) => [...root.querySelectorAll('.origam-btn')].map(el => el.getAttribute('aria-pressed'))
const pressedIn = (template: string) => pressed(render(`<div>${template}</div>`).element)

describe('OrigamBtnToggle — aria-pressed (#2090)', () => {
    it('announces the state of every button and follows the selection', async () => {
        const wrapper = render(`<div><origam-btn-toggle model-value="a">${VALUES}</origam-btn-toggle></div>`)
        expect(pressed(wrapper.element)).toEqual(['true', 'false'])

        const free = render(`<div><origam-btn-toggle multiple>${VALUES}</origam-btn-toggle></div>`)
        expect(pressed(free.element)).toEqual(['false', 'false'])
        await free.findAll('button')[1].trigger('click')
        expect(pressed(free.element)).toEqual(['false', 'true'])
        await free.findAll('button')[0].trigger('click')
        expect(pressed(free.element)).toEqual(['true', 'true'])
        await free.findAll('button')[1].trigger('click')
        expect(pressed(free.element)).toEqual(['true', 'false'])
    })

    it('covers the buttons built from `items`', () => {
        expect(pressedIn('<origam-btn-toggle model-value="b" :items="[{ value: \'a\', text: \'A\' }, { value: \'b\', text: \'B\' }]"/>')).toEqual(['false', 'true'])
    })

    it.each([
        ['a lone button', '<origam-btn active>A</origam-btn>'],
        ['a plain group', '<origam-btn-group><origam-btn>A</origam-btn></origam-btn-group>'],
        ['a link in a toggle', '<origam-btn-toggle model-value="a"><origam-btn value="a" href="/a">A</origam-btn></origam-btn-toggle>'],
        ['a bottom nav button', '<origam-bottom-nav><origam-btn value="a">A</origam-btn></origam-bottom-nav>'],
        ['a bottom nav link', '<origam-bottom-nav><origam-btn href="/a">A</origam-btn></origam-bottom-nav>']
    ])('leaves %s alone', (_, template) => {
        expect(pressedIn(template)).toEqual([null])
    })

    it('gives way to the attributes of the developer', () => {
        const wrapper = render(`<div><origam-btn-toggle model-value="a">
            <origam-btn value="a" aria-pressed="mixed">A</origam-btn>
            <origam-btn value="b" role="radio" aria-checked="false">B</origam-btn>
            <origam-btn value="c" tag="div" role="button">C</origam-btn>
        </origam-btn-toggle></div>`)
        expect(pressed(wrapper.element)).toEqual(['mixed', null, 'false'])
        expect(wrapper.find('[role="radio"]').attributes('aria-checked')).toBe('false')
    })
})

describe('OrigamBtnToggle — aria-pressed served, then hydrated (#2090)', () => {
    it.each([
        ['modelValue', `<origam-btn-toggle v-model="model" >${VALUES}</origam-btn-toggle>`, 'b', ['false', 'true']],
        ['modelValue by index', `<origam-btn-toggle v-model="model">${NO_VALUES}</origam-btn-toggle>`, 1, ['false', 'true']],
        ['mandatory, no modelValue', `<origam-btn-toggle mandatory>${VALUES}</origam-btn-toggle>`, undefined, ['true', 'false']],
        ['mandatory, no value at all', `<origam-btn-toggle mandatory>${NO_VALUES}</origam-btn-toggle>`, undefined, ['true', 'false']]
    ])('%s', async (_, template, initial, expected) => {
        const app = () => createSSRApp({ components, template, setup: () => ({ model: ref(initial) }) })
            .use(createOrigam({ ssr: true }))
        const host = document.createElement('div')
        host.innerHTML = await renderToString(app())
        document.body.append(host)
        expect(pressed(host)).toEqual(expected)

        const client = app()
        client.mount(host)
        await nextTick()
        expect(pressed(host)).toEqual(expected)

        const other = expected.indexOf('false')
        host.querySelectorAll('button')[other].click()
        await nextTick()
        expect(pressed(host)).toEqual([...expected].reverse())
        client.unmount()
        host.remove()
    })
})

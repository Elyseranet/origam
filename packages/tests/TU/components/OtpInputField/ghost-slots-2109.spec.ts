// #2109 — typed slots that OtpInputField and three charts never rendered.
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'

import OrigamChartPyramid from '@origam/components/Chart/OrigamChartPyramid.vue'
import OrigamChartSankey from '@origam/components/Chart/OrigamChartSankey.vue'
import OrigamChartTreemap from '@origam/components/Chart/OrigamChartTreemap.vue'
import OrigamOtpInputField from '@origam/components/OtpInputField/OrigamOtpInputField.vue'
import { createOrigam } from '@origam/origam'

const render = (component: any, props: Record<string, unknown>, slots: Record<string, any> = {}) =>
    mount(component, { props, slots, global: { plugins: [createOrigam()] } })

const mark = (seen: Record<string, any>) => (name: string, tag = 'i') => (data: any) => { seen[name] = data; return h(tag, { class: `mine-${name}` }) }

describe('OtpInputField ghost slots (#2109)', () => {
    it('renders #field in place of the cells, with the TextField payload', () => {
        const seen: Record<string, any> = {}
        const wrapper = render(OrigamOtpInputField, {}, { field: mark(seen)('field') })

        expect(wrapper.find('i.mine-field').exists()).toBe(true)
        expect(wrapper.findAll('.origam-otp-input-field__field')).toHaveLength(0)
        expect(Object.keys(seen.field).sort()).toEqual(['id', 'isDirty', 'isDisabled', 'isReadonly', 'isValid'])
    })

    it('renders #message, #messages and #details under the cells', () => {
        const seen: Record<string, any> = {}
        const one = render(OrigamOtpInputField, { messages: 'hello' }, { message: mark(seen)('message'), details: mark(seen)('details') })
        expect(one.find('i.mine-message').exists()).toBe(true)
        expect(one.find('i.mine-details').exists()).toBe(true)
        expect(seen.message.message).toBe('hello')

        const all = render(OrigamOtpInputField, { messages: 'hello' }, { messages: mark(seen)('messages') })
        expect(all.find('i.mine-messages').exists()).toBe(true)
        expect(seen.messages).toMatchObject({ hasMessages: true, messages: ['hello'] })
    })
})

describe('chart label slots (#2109)', () => {
    const cases = [
        ['slice-label', OrigamChartPyramid, { series: [{ name: 's', data: [{ x: 'A', y: 3 }, { x: 'B', y: 2 }] }] }, '.origam-chart__pyramid-label'],
        ['node-label', OrigamChartSankey, { series: [{ name: 's', data: [{ from: 'A', to: 'B', value: 3 }] }] }, '.origam-chart__sankey-label'],
        ['tile-label', OrigamChartTreemap, { series: [{ name: 's', data: [{ name: 'A', value: 3 }] }] }, '.origam-chart__treemap-label']
    ] as const

    it.each(cases)('#%s replaces the default label', async (name, component, props, label) => {
        const seen: Record<string, any> = {}
        const wrapper = render(component, { ...props, width: 600, height: 400 }, { [name]: mark(seen)(name, 'tspan') })
        await nextTick()

        expect(wrapper.find(`${label} tspan.mine-${name}`).exists()).toBe(true)
        expect(wrapper.find(label).text()).toBe('')
        expect(wrapper.findAll(`${label}--value`)).toHaveLength(0)
        expect(seen[name]).toHaveProperty('value')
        expect(seen[name]).toHaveProperty('color')
    })
})

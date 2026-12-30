// #1712 — OrigamWizardForm composes OrigamStepper + one OrigamForm per step.
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, ref } from 'vue'

import OrigamTextField from '@origam/components/TextField/OrigamTextField.vue'
import OrigamWizardForm from '@origam/components/WizardForm/OrigamWizardForm.vue'
import { createOrigam } from '@origam/origam'


const items = [{ title: 'A' }, { title: 'B' }]
const required = (v: string) => !!v || 'Required'

const mountWizard = (props: Record<string, unknown> = {}, rules: Array<any> = [required]) => {
    const submits: Array<any> = []
    const host = defineComponent(() => {
        const values = ref<Record<string, any>>({})
        const slots = Object.fromEntries(['a', 'b'].map((name, index) => [
            `step-${index}`,
            (slot: any) => h(OrigamTextField, {
                name,
                rules,
                modelValue: slot.values[name],
                'onUpdate:modelValue': (v: string) => slot.update({ [name]: v })
            })
        ]))

        return () => h(OrigamWizardForm, {
            items,
            modelValue: values.value,
            'onUpdate:modelValue': (v: any) => values.value = v,
            onSubmit: (v: any) => submits.push(v),
            ...props
        }, slots)
    })
    const wrapper = mount(host, { attachTo: document.body, global: { plugins: [createOrigam()] } })
    const next = async (step: number) => {
        await wrapper.find(`[data-cy="wizard-step-${step}"] [data-cy="wizard-next"]`).trigger('click')
        await flushPromises()
    }
    const type = async (step: number, value: string) => {
        await wrapper.find(`[data-cy="wizard-step-${step}"] input`).setValue(value)
        await flushPromises()
    }
    const visible = () => wrapper.findAll('.origam-wizard-form__step').findIndex(s => (s.element as HTMLElement).style.display !== 'none')

    return { wrapper, submits, next, type, visible }
}

describe('OrigamWizardForm', () => {
    it('blocks an invalid step and focuses its first error', async () => {
        const { wrapper, next, visible } = mountWizard()
        await next(0)
        expect(visible()).toBe(0)
        expect(document.activeElement).toBe(wrapper.find('[data-cy="wizard-step-0"] input').element)
    })

    it('advances, keeps values going back, ignores a double click', async () => {
        const { wrapper, submits, next, type, visible } = mountWizard()
        await type(0, 'x')
        await next(0)
        expect(visible()).toBe(1)
        expect(document.activeElement).toBe(wrapper.find('[data-cy="wizard-step-1"]').element)

        await wrapper.find('[data-cy="wizard-step-1"] [data-cy="wizard-prev"]').trigger('click')
        await flushPromises()
        expect((wrapper.find('[data-cy="wizard-step-0"] input').element as HTMLInputElement).value).toBe('x')

        await next(0)
        await type(1, 'y')
        await next(1)
        await wrapper.find('[data-cy="wizard-step-1"] [data-cy="wizard-next"]').trigger('click', { detail: 2 })
        await flushPromises()
        expect(submits).toEqual([{ a: 'x', b: 'y' }])
    })

    it('waits for async validators and ignores a second submit meanwhile', async () => {
        const release: Array<() => void> = []
        const slow = () => new Promise<boolean>(resolve => release.push(() => resolve(true)))
        const { wrapper, submits, next, visible } = mountWizard({ step: 1 }, [slow])
        const settle = async () => {
            for (let i = 0; i < 5; i++) {
                release.splice(0).forEach(r => r())
                await flushPromises()
            }
        }
        await settle()

        const form = wrapper.find('[data-cy="wizard-step-1"] form')
        await form.trigger('submit')
        await form.trigger('submit')
        expect(submits).toHaveLength(0)
        await settle()
        expect(submits).toHaveLength(1)
        await next(1)
        await settle()
        expect(submits).toHaveLength(2)
        expect(visible()).toBe(1)
    })

    it('sends back to the first invalid earlier step on finish and on a forward header click', async () => {
        const finish = mountWizard({ step: 1 })
        await finish.type(1, 'y')
        await finish.next(1)
        expect(finish.submits).toHaveLength(0)
        expect(finish.visible()).toBe(0)
        expect(document.activeElement).toBe(finish.wrapper.find('[data-cy="wizard-step-0"] input').element)

        const header = mountWizard({ clickable: true })
        await header.wrapper.find('[data-cy="stepper-item-1"]').trigger('click')
        await flushPromises()
        expect(header.visible()).toBe(0)
    })
})

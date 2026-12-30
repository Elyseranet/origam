// #1712 — `disabled` / `readonly` set on the form reach its fields. They never did:
// an absent Boolean prop is `false`, so `props.disabled ?? form` never read the form.
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'

import OrigamForm from '@origam/components/Form/OrigamForm.vue'
import OrigamTextField from '@origam/components/TextField/OrigamTextField.vue'
import { createOrigam } from '@origam/origam'

const input = (props: Record<string, unknown>) => mount(OrigamForm, {
    props,
    slots: { default: () => h(OrigamTextField) },
    global: { plugins: [createOrigam()] }
}).find('input').element as HTMLInputElement

describe('OrigamForm disabled / readonly', () => {
    it('reaches the fields', () => {
        expect(input({}).disabled).toBe(false)
        expect(input({}).readOnly).toBe(false)
        expect(input({ disabled: true }).disabled).toBe(true)
        expect(input({ readonly: true }).readOnly).toBe(true)
    })
})

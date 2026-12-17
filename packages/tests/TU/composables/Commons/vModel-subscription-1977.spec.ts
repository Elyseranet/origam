// #1977 — `isControlled` reads `props[prop]` only to SUBSCRIBE: `has()` reads the
// non-reactive vnode props, so the computed re-evaluates solely because the prop changed.

import { defineComponent, h, nextTick, reactive } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { useVModel } from '@origam/composables/Commons/vModel.composable'

function setup (kebab: boolean) {
    const prop = kebab ? 'modelValue' : 'value'
    const parent = reactive<{ controlled: boolean }>({ controlled: false })
    let api!: { value: any }
    const Child = defineComponent({
        props: { [prop]: { type: String, default: undefined } },
        emits: [`update:${prop}`],
        setup (props) {
            api = useVModel(props as any, prop as any) as any
            return () => h('div')
        }
    })
    mount(defineComponent({
        render: () => h(Child, parent.controlled ? { [prop]: 'x', [`onUpdate:${prop}`]: () => {} } : {})
    }))
    return { parent, api: () => api }
}

describe.each([['camelCase prop', false], ['kebab-able prop', true]])('useVModel isControlled subscription — %s', (_n, kebab) => {
    it('switches to controlled when the prop and listener appear', async () => {
        const { parent, api } = setup(kebab)
        parent.controlled = true
        await nextTick()
        expect(api().value).toBe('x')
        api().value = 'z'
        await nextTick()
        expect(api().value).toBe('x')
    })
})

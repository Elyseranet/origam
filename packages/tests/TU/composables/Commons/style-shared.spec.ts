/**
 * #1904 — `useStyle()` appended one `<style>` per instance: /interfaces carried
 * ~5 100 of them. Every rule now lives in ONE shared `<style>`, rules are keyed
 * by their text and ref-counted, and a rule with no declaration is not written.
 *
 * Reads the shared sheet's CSSOM, never `getComputedStyle` (blind to `var()`
 * under jsdom, #398).
 */
import { computed, defineComponent, h, nextTick, ref } from 'vue'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'

import { OrigamBtn } from '@origam/components'
import { SHARED_STYLE_TAG_ID } from '@origam/consts/Commons/ssr-style.const'
import { useStyle } from '@origam/composables/Commons/style.composable'

const sharedRules = (): string[] => {
    const el = document.getElementById(SHARED_STYLE_TAG_ID) as HTMLStyleElement | null

    return el?.sheet ? Array.from(el.sheet.cssRules).map((rule) => rule.cssText) : []
}

const originTags = () => document.head.querySelectorAll('style[id^="origam-style-"]')

const Styled = defineComponent({
    name: 'OrigamSharedStyleHost',
    props: { uniq: { type: String, default: undefined }, color: { type: String, default: undefined } },
    setup (props) {
        const { id } = useStyle(computed(() => (props.color ? { color: props.color } : {})), () => props.uniq)

        return () => h('div', { id: id.value })
    }
})

const mountMany = (count: number, props: Record<string, string | undefined>) =>
    mount({ render: () => Array.from({ length: count }, () => h(Styled, props)) }, { attachTo: document.body })

describe('useStyle — one shared sheet (#1904)', () => {
    afterEach(() => {
        document.body.innerHTML = ''
    })

    it('N instances producing the same rule share ONE declaration, removed with the last one', () => {
        const wrapper = mountMany(5, { uniq: 'same', color: 'red' })

        expect(sharedRules()).toEqual(['#same { color: red; }'])

        wrapper.unmount()

        expect(sharedRules()).toEqual([])
    })

    it('the shared rule survives until its LAST holder unmounts', async () => {
        const count = ref(3)
        const wrapper = mount({
            render: () => Array.from({ length: count.value }, () => h(Styled, { uniq: 'same', color: 'red' }))
        }, { attachTo: document.body })

        count.value = 1
        await nextTick()
        expect(sharedRules()).toEqual(['#same { color: red; }'])

        count.value = 0
        await nextTick()
        expect(sharedRules()).toEqual([])

        wrapper.unmount()
    })

    it('different rules stay distinct', () => {
        const wrapper = mount({
            render: () => [h(Styled, { uniq: 'a', color: 'red' }), h(Styled, { uniq: 'b', color: 'blue' })]
        }, { attachTo: document.body })

        expect(sharedRules()).toEqual(['#a { color: red; }', '#b { color: blue; }'])

        wrapper.unmount()
    })

    it('a rule with no declaration injects nothing', () => {
        const wrapper = mountMany(4, {})

        expect(sharedRules()).toEqual([])
        expect(originTags().length).toBeLessThanOrEqual(1)

        wrapper.unmount()
    })

    it('a rule that changes replaces its declaration, and emptying it removes it', async () => {
        const color = ref<string | undefined>('red')
        const wrapper = mount({ render: () => h(Styled, { uniq: 'x', color: color.value }) }, { attachTo: document.body })

        expect(sharedRules()).toEqual(['#x { color: red; }'])

        color.value = 'blue'
        await nextTick()
        expect(sharedRules()).toEqual(['#x { color: blue; }'])

        color.value = undefined
        await nextTick()
        expect(sharedRules()).toEqual([])

        wrapper.unmount()
    })

    it('the number of <style> tags does not grow with the number of Btn instances', () => {
        const wrapper = mount({
            render: () => Array.from({ length: 50 }, (_, index) => h(OrigamBtn, { bgColor: index % 2 ? 'primary' : 'danger' }, () => 'x'))
        }, { attachTo: document.body })

        expect(originTags()).toHaveLength(1)
        expect(sharedRules()).toHaveLength(50)

        wrapper.unmount()

        expect(sharedRules()).toEqual([])
    })
})

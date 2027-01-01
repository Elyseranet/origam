import { mount } from '@vue/test-utils'
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

import { OrigamAlert } from '../../../../ds/src/components/Alert/index'
import { OrigamTextareaFieldRichToolbar } from '../../../../ds/src/components/TextareaField/index'
import { TEXTAREA_TOOLBAR_COMMAND } from '../../../../ds/src/enums/TextareaField/textarea-field-rich-toolbar.enum'
import { createOrigam } from '../../../../ds/src/origam'
import { createOrigamCore } from '../../../../ds/src/origam-core'

import type { IOrigamOptions } from '../../../../ds/src/interfaces/Commons/commons.interface'

const COMPONENTS = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../ds/src/components')

const mountAlert = (props: Record<string, unknown>, options: IOrigamOptions = {}) =>
    mount(OrigamAlert, { props: { text: 'Saved', ...props }, global: { plugins: [createOrigamCore(options)] } })

/*********************************************************
 * Embedded icons (#2098)
 *
 * @description
 * Without the MDI font, an `<i class="mdi-...">` measures 0x0. The icons the
 * components set themselves are SVG; the ones a developer or a theme sets keep
 * their own set.
 ********************************************************/
describe('icons set by the components (#2098)', () => {
    it('no component names an MDI font icon by itself', () => {
        const offenders = (readdirSync(COMPONENTS, { recursive: true }) as string[])
            .filter(file => file.endsWith('.vue'))
            .flatMap(file => readFileSync(resolve(COMPONENTS, file), 'utf8').split('\n')
                .filter(line => !/^\s*(\*|\/\/)/.test(line) && /['"](mdi:)?mdi-/.test(line))
                .map(line => `${file}: ${line.trim()}`))

        expect(offenders).toEqual([])
    })

    it.each(['success', 'info', 'warning', 'error'])('status "%s" and the close icon are SVG', (status) => {
        const wrapper = mountAlert({ status, closable: true })

        expect(wrapper.findAll('.origam-icon__svg path')).toHaveLength(2)
        expect(wrapper.find('.mdi').exists()).toBe(false)
    })

    it('the rich toolbar shows one icon and one name per command', () => {
        const items = Object.values(TEXTAREA_TOOLBAR_COMMAND)
        const wrapper = mount(OrigamTextareaFieldRichToolbar, {
            props: { items, active: {} } as never,
            global: { plugins: [createOrigamCore()] }
        })

        const names = wrapper.findAll('button').map(button => button.attributes('aria-label'))

        expect(wrapper.findAll('.origam-icon__svg path')).toHaveLength(items.length)
        expect(new Set(names).size).toBe(items.length)
        expect(names.every(name => name && !name.startsWith('origam.'))).toBe(true)
    })

    it('an icon set by the developer keeps its set', () => {
        const wrapper = mountAlert({ closable: true, closeIcon: 'mdi-window-close' })

        expect(wrapper.find('.mdi.mdi-window-close').exists()).toBe(true)
        expect(wrapper.find('.origam-icon__svg').exists()).toBe(false)
    })

    it('an icon set by a theme keeps its set', () => {
        const origam = createOrigam({ themes: [{ name: 'brandx', components: { 'origam-alert': { closeIcon: 'mdi:mdi-window-close' } }, vars: {} }] })
        origam._defaultsRef.value = origam._activeDefaultsFor('brandx', undefined)
        const wrapper = mount(OrigamAlert, { props: { text: 'Saved', closable: true }, global: { plugins: [origam] } })

        expect(wrapper.find('.mdi.mdi-window-close').exists()).toBe(true)
    })

    it('a status alias set by the developer wins', () => {
        const wrapper = mountAlert({ status: 'success' }, { icons: { aliases: { success: 'mdi-thumb-up' } } })

        expect(wrapper.find('.mdi.mdi-thumb-up').exists()).toBe(true)
        expect(wrapper.find('.origam-icon__svg').exists()).toBe(false)
    })
})

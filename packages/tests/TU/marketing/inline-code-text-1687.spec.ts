// #1687 — les accents graves d'un texte de référence sont rendus en <code>, sans HTML injecté.
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import InlineCodeText from '~/components/InlineCodeText.vue'
import { sanitizeAnatomyHtml } from '~/utils/anatomy-slot.util'
import { stripInlineCode } from '~/utils/inline-code.util'

const render = (text: string) => mount({ components: { InlineCodeText }, props: ['text'], template: '<p><InlineCodeText :text="text" /></p>' }, { props: { text } })

describe('InlineCodeText', () => {
    it('renders backtick spans as <code> and keeps the rest as text', () => {
        const w = render('Value of the prop `variant` of `<OrigamChip>`.')

        expect(w.findAll('code').map(c => c.text())).toEqual(['variant', '<OrigamChip>'])
        expect(w.text()).toBe('Value of the prop variant of <OrigamChip>.')
    })

    it('never turns the text into elements, and leaves a lone backtick', () => {
        const w = render('<img src=x onerror=alert(1)> and a ` alone')

        expect(w.find('img').exists()).toBe(false)
        expect(w.find('code').exists()).toBe(false)
        expect(w.text()).toContain('a ` alone')
    })

    it('does the same in the anatomy legend, on escaped markup only', () => {
        expect(sanitizeAnatomyHtml('the `<img>` slot')).toBe('the <code>&lt;img></code> slot')
    })
})

describe('stripInlineCode (#2125)', () => {
    it('drops the backticks for meta tags, without markup', () => {
        expect(stripInlineCode('the `variant` of `<OrigamChip>` and a ` alone')).toBe('the variant of <OrigamChip> and a ` alone')
    })
})

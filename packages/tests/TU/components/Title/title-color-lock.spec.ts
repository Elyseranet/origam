// #1962 — an explicit `color` locks OrigamTitle against `v-contrast` (OrigamBtn's rule).
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import OrigamTitle from '@origam/components/Title/OrigamTitle.vue'

describe('OrigamTitle colour lock (#1962)', () => {
    it('sets data-origam-color-locked when color is passed', () => {
        const w = mount(OrigamTitle, { props: { text: 'T', color: 'primary' } })
        expect(w.attributes('data-origam-color-locked')).toBe('true')
    })

    it('does not set it without color', () => {
        const w = mount(OrigamTitle, { props: { text: 'T' } })
        expect(w.attributes('data-origam-color-locked')).toBeUndefined()
    })
})

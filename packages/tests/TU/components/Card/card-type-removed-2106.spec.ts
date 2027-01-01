// #2106 — `type` was declared and read nowhere.
import { describe, expect, it } from 'vitest'

import OrigamCard from '@origam/components/Card/OrigamCard.vue'

describe('OrigamCard', () => {
    it('declares no `type` prop', () => {
        expect(Object.keys((OrigamCard as unknown as { props: object }).props)).not.toContain('type')
    })
})

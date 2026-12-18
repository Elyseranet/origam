// #1282 — `connectors` prop: false hides the connector <svg>, default keeps it.
import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import OrigamBracket from '@origam/components/Bracket/OrigamBracket.vue'
import type { IBracketRound } from '@origam/interfaces'
import { createOrigam } from '@origam/origam'

beforeEach(() => {
    global.ResizeObserver = vi.fn(class { observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn() }) as any
})

const match = (id: string) => ({ id, competitorA: { id: `${id}a`, name: 'A' }, competitorB: { id: `${id}b`, name: 'B' }, status: 'pending' as const })
const ROUNDS: IBracketRound[] = [
    { id: 'r1', title: 'R1', matches: [match('m1'), match('m2')] },
    { id: 'r2', title: 'R2', matches: [match('m3')] }
]

const mountBracket = (props: Record<string, unknown> = {}) =>
    mount(OrigamBracket, { props: { rounds: ROUNDS, ...props }, global: { plugins: [createOrigam()] } })

describe('OrigamBracket connectors (#1282)', () => {
    it('renders the connector svg by default', () => {
        expect(mountBracket().find('.origam-bracket__connectors').exists()).toBe(true)
    })

    it('renders none with connectors=false', () => {
        expect(mountBracket({ connectors: false }).find('.origam-bracket__connectors').exists()).toBe(false)
    })
})

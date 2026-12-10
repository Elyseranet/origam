// #1021 — the #1013 restriction is lifted: Bracket and BracketMatch declare the
// full logical border / corner surface again, because the match-card SCSS now maps
// it through logical longhands (LTR/RTL behaviour: e2e-bench/bracket-rtl.spec.ts).
// Observed on the runtime props descriptor, not by grepping source text.

import { describe, expect, it } from 'vitest'

import OrigamBracket from '@origam/components/Bracket/OrigamBracket.vue'
import OrigamBracketMatch from '@origam/components/Bracket/OrigamBracketMatch.vue'
import OrigamBracketCompetitor from '@origam/components/Bracket/OrigamBracketCompetitor.vue'
import { bracketSurfaceVars } from '@origam/utils/Bracket/bracket-surface.util'

const LOGICAL_PROPS = [
    'borderBlockStart', 'borderBlockEnd', 'borderInlineStart', 'borderInlineEnd',
    'borderBlockStartColor', 'borderBlockEndColor', 'borderInlineStartColor', 'borderInlineEndColor',
    'roundedStartStart', 'roundedStartEnd', 'roundedEndStart', 'roundedEndEnd'
] as const

const propKeys = (component: unknown): string[] => Object.keys((component as { props?: Record<string, unknown> }).props ?? {})

describe('#1021 — Bracket declares the full logical surface', () => {
    it.each([
        ['OrigamBracket', OrigamBracket],
        ['OrigamBracketMatch', OrigamBracketMatch],
        ['OrigamBracketCompetitor', OrigamBracketCompetitor]
    ])('%s declares every logical edge and corner', (_label, component) => {
        const keys = propKeys(component)

        for (const prop of LOGICAL_PROPS) expect(keys).toContain(prop)
    })

    it('bracketSurfaceVars emits a custom property for each logical edge and corner', () => {
        const vars = bracketSurfaceVars({
            borderInlineStart: '4px', borderInlineEnd: '2px',
            borderInlineStartColor: '#f00', borderInlineEndColor: '#00f',
            roundedStartStart: '10px', roundedEndEnd: '40px'
        })

        expect(vars['--origam-bracket-match---border-inline-start-width']).toBe('4px')
        expect(vars['--origam-bracket-match---border-inline-end-width']).toBe('2px')
        expect(vars['--origam-bracket-match---border-inline-start-color']).toBe('#f00')
        expect(vars['--origam-bracket-match---border-inline-end-color']).toBe('#00f')
        expect(vars['--origam-bracket-match---border-start-start-radius']).toBe('10px')
        expect(vars['--origam-bracket-match---border-end-end-radius']).toBe('40px')
    })
})

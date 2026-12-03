/**
 * break-opportunities.util.spec.ts — #1685 : un nom long se coupe aux `_` et aux
 * bosses de chameau, jamais au milieu d'un mot.
 */
import { describe, expect, it } from 'vitest'

import { breakOpportunities } from '~/utils/break-opportunities.util'

describe('breakOpportunities', () => {
    it('coupe après chaque underscore', () => {
        expect(breakOpportunities('PARALLAX_DIRECTION')).toEqual(['PARALLAX_', 'DIRECTION'])
    })

    it('coupe avant la majuscule qui suit une minuscule', () => {
        expect(breakOpportunities('ICommonsComponentProps')).toEqual(['ICommons', 'Component', 'Props'])
    })

    it('ne coupe pas un mot ni une suite de majuscules', () => {
        expect(breakOpportunities('clamp')).toEqual(['clamp'])
        expect(breakOpportunities('URL')).toEqual(['URL'])
    })

    it('recolle exactement le texte d\'origine', () => {
        expect(breakOpportunities('use_ColorHSLValue2X').join('')).toBe('use_ColorHSLValue2X')
    })
})

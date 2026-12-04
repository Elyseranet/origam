/*********************************************************
 * Bracket data shared by the bench specs and fixtures (#1727, L7b)
 *
 * @description
 * Copied verbatim from the Histoire `OrigamBracket` story (`SINGLE_ELIM_8`,
 * `SINGLE_ELIM_4`, `DOUBLE_ELIM_4`, `ROUND_ROBIN_4`): a scene is JSON, so the
 * rounds travel as data.
 ********************************************************/
type TRound = Record<string, unknown>

export const SINGLE_ELIM_8: TRound[] = [
	{
		id: 'qf',
		title: 'Quarter-finals',
		matches: [
			{
				id: 'qf1',
				competitorA: { id: 't1', name: 'T1', seed: 1 },
				competitorB: { id: 'navi', name: 'NaVi', seed: 8 },
				scoreA: 2,
				scoreB: 0,
				winnerId: 't1',
				status: 'completed',
				nextMatchId: 'sf1'
			},
			{
				id: 'qf2',
				competitorA: { id: 'g2', name: 'G2', seed: 5 },
				competitorB: { id: 'tl', name: 'Team Liquid', seed: 4 },
				scoreA: 2,
				scoreB: 1,
				winnerId: 'g2',
				status: 'completed',
				nextMatchId: 'sf1'
			},
			{
				id: 'qf3',
				competitorA: { id: 'fnc', name: 'FNATIC', seed: 3 },
				competitorB: { id: 'astralis', name: 'Astralis', seed: 6 },
				scoreA: 0,
				scoreB: 2,
				winnerId: 'astralis',
				status: 'completed',
				nextMatchId: 'sf2'
			},
			{
				id: 'qf4',
				competitorA: { id: 'c9', name: 'Cloud9', seed: 7 },
				competitorB: { id: 'faze', name: 'FaZe', seed: 2 },
				scoreA: 1,
				scoreB: 2,
				winnerId: 'faze',
				status: 'completed',
				nextMatchId: 'sf2'
			}
		]
	},
	{
		id: 'sf',
		title: 'Semi-finals',
		matches: [
			{
				id: 'sf1',
				competitorA: { id: 't1', name: 'T1', seed: 1 },
				competitorB: { id: 'g2', name: 'G2', seed: 5 },
				scoreA: 2,
				scoreB: 1,
				winnerId: 't1',
				status: 'completed',
				nextMatchId: 'final'
			},
			{
				id: 'sf2',
				competitorA: { id: 'astralis', name: 'Astralis', seed: 6 },
				competitorB: { id: 'faze', name: 'FaZe', seed: 2 },
				status: 'live',
				nextMatchId: 'final'
			}
		]
	},
	{
		id: 'final',
		title: 'Final',
		matches: [
			{
				id: 'final',
				competitorA: { id: 't1', name: 'T1', seed: 1 },
				competitorB: null,
				status: 'pending'
			}
		]
	}
]

export const SINGLE_ELIM_4: TRound[] = [
	{
		id: 'sf',
		title: 'Semi-finals',
		matches: [
			{
				id: 'sf1',
				competitorA: { id: 't1', name: 'T1', seed: 1 },
				competitorB: { id: 'g2', name: 'G2', seed: 4 },
				scoreA: 2,
				scoreB: 0,
				winnerId: 't1',
				nextMatchId: 'f1'
			},
			{
				id: 'sf2',
				competitorA: { id: 'fnc', name: 'FNATIC', seed: 2 },
				competitorB: { id: 'tl', name: 'Team Liquid', seed: 3 },
				scoreA: 1,
				scoreB: 2,
				winnerId: 'tl',
				nextMatchId: 'f1'
			}
		]
	},
	{
		id: 'final',
		title: 'Final',
		matches: [
			{
				id: 'f1',
				competitorA: { id: 't1', name: 'T1', seed: 1 },
				competitorB: { id: 'tl', name: 'Team Liquid', seed: 3 },
				scoreA: 3,
				scoreB: 2,
				winnerId: 't1',
				status: 'completed'
			}
		]
	}
]

export const DOUBLE_ELIM_4: TRound[] = [
	{
		id: 'wb-sf',
		title: 'Winner semis',
		side: 'winner',
		matches: [
			{
				id: 'wsf1',
				competitorA: { id: 't1', name: 'T1' },
				competitorB: { id: 'g2', name: 'G2' },
				scoreA: 2, scoreB: 0, winnerId: 't1',
				status: 'completed', nextMatchId: 'wf'
			},
			{
				id: 'wsf2',
				competitorA: { id: 'fnc', name: 'FNATIC' },
				competitorB: { id: 'tl', name: 'Team Liquid' },
				scoreA: 1, scoreB: 2, winnerId: 'tl',
				status: 'completed', nextMatchId: 'wf'
			}
		]
	},
	{
		id: 'wb-f',
		title: 'Winner final',
		side: 'winner',
		matches: [
			{
				id: 'wf',
				competitorA: { id: 't1', name: 'T1' },
				competitorB: { id: 'tl', name: 'Team Liquid' },
				scoreA: 2, scoreB: 1, winnerId: 't1',
				status: 'completed', nextMatchId: 'gf'
			}
		]
	},
	{
		id: 'lb-r1',
		title: 'Losers round 1',
		side: 'loser',
		matches: [
			{
				id: 'lr1',
				competitorA: { id: 'g2', name: 'G2' },
				competitorB: { id: 'fnc', name: 'FNATIC' },
				scoreA: 2, scoreB: 1, winnerId: 'g2',
				status: 'completed', nextMatchId: 'lf'
			}
		]
	},
	{
		id: 'lb-f',
		title: 'Losers final',
		side: 'loser',
		matches: [
			{
				id: 'lf',
				competitorA: { id: 'g2', name: 'G2' },
				competitorB: { id: 'tl', name: 'Team Liquid' },
				scoreA: 1, scoreB: 2, winnerId: 'tl',
				status: 'completed', nextMatchId: 'gf'
			}
		]
	},
	{
		id: 'gf',
		title: 'Grand Final',
		side: 'grand-final',
		matches: [
			{
				id: 'gf',
				competitorA: { id: 't1', name: 'T1' },
				competitorB: { id: 'tl', name: 'Team Liquid' },
				status: 'pending',
				advantage: { competitorId: 't1', rounds: 1 }
			}
		]
	}
]

export const ROUND_ROBIN_4: TRound[] = [
	{
		id: 'rr',
		title: 'Group stage',
		matches: [
			{
				id: 'rr1',
				competitorA: { id: 't1', name: 'T1' },
				competitorB: { id: 'g2', name: 'G2' },
				scoreA: 2, scoreB: 1, winnerId: 't1'
			},
			{
				id: 'rr2',
				competitorA: { id: 't1', name: 'T1' },
				competitorB: { id: 'fnc', name: 'FNATIC' },
				scoreA: 2, scoreB: 0, winnerId: 't1'
			},
			{
				id: 'rr3',
				competitorA: { id: 't1', name: 'T1' },
				competitorB: { id: 'tl', name: 'Team Liquid' },
				scoreA: 1, scoreB: 2, winnerId: 'tl'
			},
			{
				id: 'rr4',
				competitorA: { id: 'g2', name: 'G2' },
				competitorB: { id: 'fnc', name: 'FNATIC' },
				scoreA: 2, scoreB: 1, winnerId: 'g2'
			},
			{
				id: 'rr5',
				competitorA: { id: 'g2', name: 'G2' },
				competitorB: { id: 'tl', name: 'Team Liquid' },
				scoreA: 0, scoreB: 2, winnerId: 'tl'
			},
			{
				id: 'rr6',
				competitorA: { id: 'fnc', name: 'FNATIC' },
				competitorB: { id: 'tl', name: 'Team Liquid' },
				scoreA: 1, scoreB: 2, winnerId: 'tl'
			}
		]
	}
]

export const roundsFor = (variant: string | undefined, bigSingle = false): TRound[] => {
    if (variant === 'double-elimination') return DOUBLE_ELIM_4
    if (variant === 'round-robin') return ROUND_ROBIN_4

    return bigSingle ? SINGLE_ELIM_8 : SINGLE_ELIM_4
}

import { BRACKET_MATCH_STATUS } from '../../enums/Bracket/bracket-match.enum'
import type { TBracketMatchStatus } from '../../types/Bracket/bracket-match.type'

/**
 * Closed list of valid `status` values for `IBracketMatch.status`.
 */
export const BRACKET_MATCH_STATUSES: ReadonlyArray<TBracketMatchStatus> = Object.values(BRACKET_MATCH_STATUS)

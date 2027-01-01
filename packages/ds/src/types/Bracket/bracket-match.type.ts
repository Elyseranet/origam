import { BRACKET_MATCH_STATUS } from '../../enums/Bracket/bracket-match.enum'
import OrigamBracketMatch from '../../components/Bracket/OrigamBracketMatch.vue'

/*********************************************************
 * TBracketMatchStatus
 *
 * @description
 * Status of a bracket match.
 ********************************************************/
export type TBracketMatchStatus = `${BRACKET_MATCH_STATUS}`

/*********************************************************
 * TOrigamBracketMatch
 *
 * @description
 * Instance type of `<OrigamBracketMatch>`, for typing a template ref.
 ********************************************************/
export type TOrigamBracketMatch = InstanceType<typeof OrigamBracketMatch>

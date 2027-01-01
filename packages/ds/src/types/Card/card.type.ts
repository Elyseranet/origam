import OrigamCard from '../../components/Card/OrigamCard.vue'

import { CARD_CONTENT_DISPLAY, CARD_TYPE } from '../../enums/Card/card.enum'

export type TCardType = `${CARD_TYPE}`

/*********************************************************
 * TCardContentDisplay
 *
 * @description
 * Value of the `contentDisplay` prop of the card content.
 ********************************************************/
export type TCardContentDisplay = `${CARD_CONTENT_DISPLAY}`

/*********************************************************
 * TOrigamCard
 *
 * @description
 * Instance type of `<OrigamCard>`, for typing a template ref.
 ********************************************************/
export type TOrigamCard = InstanceType<typeof OrigamCard>

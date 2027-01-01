import OrigamCard from '../../components/Card/OrigamCard.vue'

import { CARD_CONTENT_DISPLAY } from '../../enums/Card/card.enum'

export type TCardContentDisplay = `${CARD_CONTENT_DISPLAY}`

export type TOrigamCard = InstanceType<typeof OrigamCard>

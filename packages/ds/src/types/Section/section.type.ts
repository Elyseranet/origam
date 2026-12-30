import OrigamSection from '../../components/Section/OrigamSection.vue'
import { SECTION_LAYOUT } from '../../enums/Section/section.enum'
import type { TEmptyStateTitleTag } from '../EmptyState/empty-state.type'

export type TOrigamSection = InstanceType<typeof OrigamSection>

export type TSectionLayout = `${SECTION_LAYOUT}`

export type TSectionTitleTag = TEmptyStateTitleTag

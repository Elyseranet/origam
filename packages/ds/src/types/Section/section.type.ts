import OrigamSection from '../../components/Section/OrigamSection.vue'
import { SECTION_LAYOUT } from '../../enums/Section/section.enum'
import type { TEmptyStateTitleTag } from '../EmptyState/empty-state.type'

/*********************************************************
 * TOrigamSection
 *
 * @description
 * Instance type of `<OrigamSection>`, for typing a template ref.
 ********************************************************/
export type TOrigamSection = InstanceType<typeof OrigamSection>

/*********************************************************
 * TSectionLayout
 *
 * @description
 * Value of the `layout` prop of `<OrigamSection>`: hero, split, centered or
 * full-bleed.
 ********************************************************/
export type TSectionLayout = `${SECTION_LAYOUT}`

/*********************************************************
 * TSectionTitleTag
 *
 * @description
 * HTML tag of the section title: `div` or `h2` to `h6`.
 ********************************************************/
export type TSectionTitleTag = TEmptyStateTitleTag

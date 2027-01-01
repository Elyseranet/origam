import { TAB_VARIANT } from '../../enums/Tabs/tab.enum'
import OrigamTab from '../../components/Tabs/OrigamTab.vue'

/*********************************************************
 * TTabVariant
 *
 * @description
 * Visual style of the tabs: default, pills or underline.
 ********************************************************/
export type TTabVariant = `${TAB_VARIANT}`

/*********************************************************
 * TOrigamTab
 *
 * @description
 * Instance type of `<OrigamTab>`, for typing a template ref.
 ********************************************************/
export type TOrigamTab = InstanceType<typeof OrigamTab>

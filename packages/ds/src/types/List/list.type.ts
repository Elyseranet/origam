import OrigamList from '../../components/List/OrigamList.vue'
import OrigamListChildren from '../../components/List/OrigamListChildren.vue'
import OrigamListGroupActivator from '../../components/List/OrigamListGroupActivator.vue'

import { LINES, LIST_ROLE } from '../../enums/List/list.enum'

export type TLines = `${LINES}`

/*********************************************************
 * TListRole
 *
 * @description
 * ARIA role of a list: list, listbox or group.
 ********************************************************/
export type TListRole = `${LIST_ROLE}`

/*********************************************************
 * TOrigamList
 *
 * @description
 * Instance type of `<OrigamList>`, for typing a template ref.
 ********************************************************/
export type TOrigamList = InstanceType<typeof OrigamList>

/*********************************************************
 * TOrigamListChildren
 *
 * @description
 * Instance type of `<OrigamListChildren>`, for typing a template ref.
 ********************************************************/
export type TOrigamListChildren = InstanceType<typeof OrigamListChildren>
/*********************************************************
 * TOrigamListGroupActivator
 *
 * @description
 * Instance type of `<OrigamListGroupActivator>`, for typing a template ref.
 ********************************************************/
export type TOrigamListGroupActivator = InstanceType<typeof OrigamListGroupActivator>

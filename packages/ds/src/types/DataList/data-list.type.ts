import OrigamDataList from '../../components/DataList/OrigamDataList.vue'
import { DATA_LIST_MODE } from '../../enums/DataList/data-list.enum'

/*********************************************************
 * TOrigamDataList
 *
 * @description
 * Instance type of `<OrigamDataList>`, for typing a template ref.
 ********************************************************/
export type TOrigamDataList = InstanceType<typeof OrigamDataList>

/*********************************************************
 * TDataListMode
 *
 * @description
 * Layout of `<OrigamDataList>`: `avatar` (default) stacks a title above its
 * text rows, `kv` is a table with the key on the left and the value on the
 * right.
 ********************************************************/
export type TDataListMode = `${DATA_LIST_MODE}`

import type { ILoaderProps } from '../../interfaces/Commons/loader.interface'
import OrigamDataTableHeaders from '../../components/DataTable/OrigamDataTableHeaders.vue'

/*********************************************************
 * TOrigamDataTableHeaders
 *
 * @description
 * Instance type of `<OrigamDataTableHeaders>`, for typing a template ref.
 ********************************************************/
export type TOrigamDataTableHeaders = InstanceType<typeof OrigamDataTableHeaders>

/*********************************************************
 * TDataTableHeadersLoaderProps
 *
 * @description
 * Loader props of the data table headers.
 ********************************************************/
export type TDataTableHeadersLoaderProps = Omit<ILoaderProps, 'tag'>

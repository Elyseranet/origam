import type { ILoaderProps } from '../../interfaces/Commons/loader.interface'
import OrigamDataTableHeaders from '../../components/DataTable/OrigamDataTableHeaders.vue'

export type TOrigamDataTableHeaders = InstanceType<typeof OrigamDataTableHeaders>

/*********************************************************
 * Omitted props (#752)
 *
 * @description
 * `tag` never had any effect on this component.
 ********************************************************/
export type TDataTableHeadersLoaderProps = Omit<ILoaderProps, 'tag'>

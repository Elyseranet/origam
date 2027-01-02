import OrigamBreadcrumbItem from '../../components/Breadcrumb/OrigamBreadcrumbItem.vue'
import type { IBreadcrumbItemProps } from '../../interfaces/Breadcrumb/breadcrumb-item.interface'

/*********************************************************
 * TOrigamBreadcrumbItem
 *
 * @description
 * Instance type of `<OrigamBreadcrumbItem>`, for typing a template ref.
 ********************************************************/
export type TOrigamBreadcrumbItem = InstanceType<typeof OrigamBreadcrumbItem>

export type TBreadcrumbItem =
    /*********************************************************
     * string
     *
     * @description
     * The item text.
     ********************************************************/
    string |
    /*********************************************************
     * Partial<IBreadcrumbItemProps>
     *
     * @description
     * Props of the breadcrumb item.
     ********************************************************/
    Partial<IBreadcrumbItemProps> | never

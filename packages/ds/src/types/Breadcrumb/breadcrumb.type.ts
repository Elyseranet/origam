import OrigamBreadcrumb from '../../components/Breadcrumb/OrigamBreadcrumb.vue'
import type { IBreadcrumbItemProps } from '../../interfaces/Breadcrumb/breadcrumb-item.interface'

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

/*********************************************************
 * TOrigamBreadcrumb
 *
 * @description
 * Instance type of `<OrigamBreadcrumb>`, for typing a template ref.
 ********************************************************/
export type TOrigamBreadcrumb = InstanceType<typeof OrigamBreadcrumb>

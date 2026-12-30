/** Lecture et écriture des textes du site depuis `/admin` (#1544). */

import { adminService } from '~/services/admin.service'
import type { ISiteTextPatch } from '~/interfaces/site-text.interface'
import type { TSiteTextError } from '~/types/site-text.type'

export function useSiteTextAdmin (page: string) {
    // `server: false` : la session admin n'existe qu'au navigateur.
    const list = useAsyncData(`admin-site-text:${ page }`, () => adminService.getSiteTexts(page), { server: false })

    async function save (patch: ISiteTextPatch): Promise<{ ok: true, value: string | null } | { ok: false, error: TSiteTextError | 'server_error' }> {
        try {
            const { value } = await adminService.saveSiteText(page, patch)

            return { ok: true, value }
        } catch (err: unknown) {
            const code = (err as { data?: { data?: { code?: TSiteTextError } } }).data?.data?.code

            return { ok: false, error: code ?? 'server_error' }
        }
    }

    return { list, save }
}

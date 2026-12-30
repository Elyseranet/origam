import { BaseService } from '~/services/base.service'
import type { ISiteTextItem, ISiteTextPatch } from '~/interfaces/site-text.interface'
import type { IAdminLoginBody, IAdminPatch, IAdminSyncResult, IAdminSyncRun } from '~/interfaces/admin.interface'

/** Écriture de l'API Reference (`/api/admin/**`) ; l'authentification est portée par un cookie httpOnly. */
export class AdminService extends BaseService {
    login (body: IAdminLoginBody): Promise<unknown> {
        return this.request('/admin/login', { method: 'POST', body })
    }

    logout (): Promise<unknown> {
        return this.request('/admin/logout', { method: 'POST' })
    }

    patchEntry (kind: string, slug: string, patch: IAdminPatch): Promise<unknown> {
        return this.request(`/admin/reference/${kind}/${slug}`, { method: 'PATCH', body: patch })
    }

    getSiteTexts (page: string): Promise<ISiteTextItem[]> {
        return this.request<ISiteTextItem[]>(`/admin/site-text/${page}`)
    }

    saveSiteText (page: string, patch: ISiteTextPatch): Promise<{ value: string | null }> {
        return this.request<{ value: string | null }>(`/admin/site-text/${page}`, { method: 'PUT', body: patch })
    }

    triggerSync (): Promise<IAdminSyncResult> {
        return this.request<IAdminSyncResult>('/admin/reference/sync', { method: 'POST' })
    }

    getSyncRuns (limit: number): Promise<IAdminSyncRun[]> {
        return this.request<IAdminSyncRun[]>('/admin/reference/sync/runs', { query: { limit } })
    }
}

export const adminService = new AdminService()

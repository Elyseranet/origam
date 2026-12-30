import { BaseService } from '~/services/base.service'
import type { TSiteTextOverrides } from '~/types/site-text.type'

export class SiteTextService extends BaseService {
    getOverrides (): Promise<TSiteTextOverrides> {
        return this.request<TSiteTextOverrides>('/site-text')
    }
}

export const siteTextService = new SiteTextService()

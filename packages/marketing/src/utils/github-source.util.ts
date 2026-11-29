import { MARKETING_DEFAULTS } from '~/consts/marketing.const'

/** Lien vers un fichier du dépôt, lu dans `MARKETING_DEFAULTS.githubRepo` : jamais une URL de dépôt en dur dans une page (#1617). */
export function githubSourceUrl (sourcePath: string): string {
    return `${MARKETING_DEFAULTS.githubRepo}/blob/main/${sourcePath}`
}

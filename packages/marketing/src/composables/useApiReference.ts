/**
 * useApiReference — composable SSR-friendly pour les pages API Reference.
 *
 * Remplace les import.meta.glob('~/consts/<catégorie>/*.const.ts', {eager:true})
 * et les imports de const catalogue par des appels à l'API Nitro.
 *
 * Trois fonctions exportées :
 *  - useReferenceCatalog  → liste légère d'une catégorie (index pages)
 *  - useReferenceDoc      → objet doc complet d'une entrée (slug pages)
 *  - useReferenceCategories → groupes d'affichage (remplace *_CATEGORIES)
 *
 * L'API validée est définie dans :
 *  - server/api/reference/[kind].get.ts
 *  - server/api/reference/[kind]/[slug].get.ts
 *  - server/api/reference/categories/[kind].get.ts
 *
 * Locale (ADR #325, task 3) : chaque appel transmet `?locale=` avec la locale
 * i18n courante (useI18n().locale), à la fois en query param ET dans la clé
 * de cache Nuxt (useFetch/useAsyncData) — sinon un changement de langue ne
 * re-fetcherait jamais côté client (le payload SSR resterait figé sur la
 * première locale rendue).
 */

import type { Ref, ComputedRef } from 'vue'
import { useI18n } from 'vue-i18n'

import type { ICatalogNeighbours } from '~/interfaces/catalog-neighbours.interface'
import type { ICatalogCategoryTile } from '~/interfaces/catalog-tile.interface'
import { referenceService } from '~/services/reference.service'
import type { TReferenceKind } from '~/types/api-reference.type'

export type { TReferenceKind } from '~/types/api-reference.type'

/**
 * Fetches the lightweight catalog for one entity family.
 *
 * Réutilise le cache Nuxt (même clé → un seul aller-réseau par page SSR).
 * Retourne un Ref<T[]> peuplé côté serveur.
 *
 * @param kind     - L'une des 8 catégories DOC_KINDS.
 * @param category - Filtre optionnel category/domain (transmis en query param).
 */
export function useReferenceCatalog<T>(
    kind: TReferenceKind,
    category?: string,
    options: { lazy?: boolean } = {},
) {
    const { locale } = useI18n()

    return useAsyncData<T[]>(
        // `key` is a getter (not a plain string) and the locale is read inside
        // the fetcher and watched, so both re-evaluate when the user switches
        // language client-side — a static key/query would keep serving the
        // first-rendered locale's payload forever.
        // `lazy` : clé STATIQUE. Une clé réactive relance la requête dès que la locale
        // change (Nuxt 4), même avec `immediate: false` et `watch: false` — la palette
        // ⌘K téléchargerait alors les 8 catégories sans avoir jamais été ouverte.
        // C'est l'appelant qui rafraîchit (`execute()`) quand il a des données à tenir à jour.
        options.lazy
            ? `catalog:${kind}:${category ?? ''}:lazy`
            : () => `catalog:${kind}:${category ?? ''}:${locale.value}`,
        () => referenceService.getCatalog<T>(kind, { category, locale: locale.value }),
        {
            default: () => [] as T[],
            watch: [locale],
            // `lazy` : ni SSR ni appel au montage — l'appelant déclenche `execute()`
            // (palette ⌘K : le catalogue n'est payé qu'à la première ouverture).
            // `watch: false` : un changement de locale ne re-télécharge rien tant
            // que l'appelant n'a pas lui-même demandé les données.
            ...(options.lazy ? { immediate: false, server: false, watch: false as const } : {}),
        }
    )
}

/**
 * Fetches the full documentation object for one entity.
 *
 * - Quand le slug est falsy, retourne null sans appel réseau.
 * - Une réponse 404 déclenche une erreur fatale Nuxt (→ error.vue).
 * - La clé réactive garantit le re-fetch lors des navigations intra-page.
 *
 * Async pour que le throw createError au niveau racine soit intercepté par
 * le pipeline SSR de Nuxt — un throw à l'intérieur du handler useAsyncData
 * est absorbé par useAsyncData et ne remonte pas au serveur.
 *
 * @param kind - L'une des 8 catégories DOC_KINDS.
 * @param slug - Slug réactif (Ref / ComputedRef) ou string statique.
 */
export async function useReferenceDoc<T>(
    kind: TReferenceKind,
    slug: Ref<string | null | undefined> | ComputedRef<string | null | undefined> | string | null | undefined,
) {
    const slugRef: Ref<string | null | undefined> = isRef(slug) ? slug : ref(slug)
    const { locale } = useI18n()
    const event = import.meta.server ? useRequestEvent() : undefined // avant l'await : le contexte Nuxt est perdu apres

    const result = await useAsyncData<T | null>(
        () => slugRef.value ? `doc:${kind}:${slugRef.value}:${locale.value}` : `doc:${kind}:__skip`,
        async () => {
            if (!slugRef.value) return null
            return await referenceService.getDoc<T>(kind, slugRef.value, { locale: locale.value })
        },
        {
            watch: [slugRef, locale],
            default: () => null as T | null,
        },
    )

    if (result.error.value && slugRef.value) {
        const status: number =
            (result.error.value as any)?.statusCode ??
            (result.error.value as any)?.status ??
            0

        /*
         * ⛔ 404 : on NE LEVE PAS. On rend `null`, et la page affiche son
         * propre etat « introuvable » — #855.
         *
         * Avant, toute erreur levait un `createError({ fatal: true })`. Les
         * HUIT pages de detail (`components`, `types`, `enums`, `interfaces`,
         * `consts`, `composables`, `utils`, `directives`) portent pourtant
         * chacune un bloc `v-if="!catalogEntry"` avec son `data-cy`
         * (`component-not-found`, `type-not-found`, …) — et ce bloc etait
         * STRUCTURELLEMENT MORT : le composable levait avant que la page
         * puisse rendre quoi que ce soit.
         *
         * Mesure avant : `/components/<slug-inconnu>` et
         * `/types/<slug-inconnu>` rendaient tous deux **HTTP 500**, jamais
         * l'etat de repli. Les specs qui l'attendent
         * (`types.spec.ts:209`, `components.spec.ts:360`) echouaient donc
         * sur un chemin que le produit ne pouvait pas emprunter.
         *
         * Les autres statuts continuent de lever : un 500 ou un 503 (base
         * absente) n'est pas « cette entree n'existe pas », c'est une panne,
         * et la masquer derriere un joli « introuvable » mentirait au
         * visiteur comme au developpeur.
         */
        if (status === 404) {
            // #1950 : la page garde son etat « introuvable », mais le statut HTTP du SSR dit 404 (liens externes, moteurs).
            if (event) setResponseStatus(event, 404)
            return result
        }

        throw createError({
            statusCode: 500,
            fatal: true,
            statusMessage: `Failed to load ${kind} '${slugRef.value}'`,
        })
    }

    return result
}

/**
 * Fetches the ordered display groups (categories / domains) for one entity family.
 *
 * Retourne les clés de catégorie sous forme de string[] (ordonnées par position).
 * Remplace les constantes statiques du type COMPONENTS_CATEGORIES.
 *
 * Ne transmet PAS `?locale=` : `doc_entry.category` est une valeur brute
 * (ex. "Layout"), jamais un couple *_key/*_fallback traduit — cf. le
 * commentaire de server/api/reference/categories/[kind].get.ts.
 *
 * @param kind - L'une des 8 catégories DOC_KINDS.
 */
export function useReferenceCategories(kind: TReferenceKind) {
    return useAsyncData<string[]>(
        `categories:${kind}`,
        () => referenceService.getCategories(kind),
        { default: () => [] },
    )
}

/**
 * Fetches the category tiles of one entity family (#1680): label key, aquarelle icon, curated order
 * and count, read in `doc_category`. `key` is the value to compare to `entry.category`.
 *
 * Ne transmet PAS `?locale=` : la réponse porte des clés i18n, que l'appelant traduit.
 */
export function useReferenceCategoryTiles(kind: TReferenceKind) {
    return useAsyncData<ICatalogCategoryTile[]>(
        `category-tiles:${kind}`,
        () => referenceService.getCategoryTiles(kind),
        { default: () => [] },
    )
}

/**
 * Fetches the navigation of a detail page (#1032): previous / next entry in
 * the category's INDEX order, and the entries of the other categories related to
 * this one (stored relations only).
 *
 * Non bloquant : une erreur laisse `data` à `null` et les blocs de navigation
 * ne se rendent pas — la fiche, elle, reste lisible. La clé est partagée par
 * tous les blocs de la page : un seul aller-réseau.
 *
 * `?locale=` : la description des voisins arrive traduite (#325).
 */
export function useCatalogNeighbours(
    kind: TReferenceKind,
    slug: Ref<string | null | undefined> | ComputedRef<string | null | undefined>,
) {
    const { locale } = useI18n()

    return useAsyncData<ICatalogNeighbours | null>(
        () => `neighbours:${kind}:${slug.value ?? '__skip'}:${locale.value}`,
        async () => {
            if (!slug.value) return null

            return await referenceService.getNeighbours(kind, slug.value, { locale: locale.value })
        },
        { watch: [slug, locale], default: () => null },
    )
}

/**
 * cache.const.ts — constantes du cache Nitro des handlers `defineCachedEventHandler`
 * (#1063). Elles vivent ici, jamais en ligne dans un handler : une valeur
 * redéclarée dans chaque fichier dérive, et la version de format ci-dessous
 * n'a de sens que si elle est UNIQUE.
 */

/** Durée de vie (s) d'une entrée de cache des handlers `server/api/reference/**`. */
export const REFERENCE_CACHE_TTL_SECONDS = 300

/** Durée de vie (s) d'une entrée de cache des handlers qui interrogent un service externe (GitHub, npm). */
export const EXTERNAL_CACHE_TTL_SECONDS = 3600

/**
 * Version de FORMAT des réponses des 4 handlers `server/api/reference/**`
 * (`reference-catalog`, `reference-doc`, `reference-categories`,
 * `reference-neighbours`). Elle préfixe la clé de cache de chacun
 * (`src/utils/reference-cache.util.ts`).
 *
 * ⛔ À INCRÉMENTER (`v1` -> `v2`, ...) dans le MÊME commit que tout changement
 * de FORME de la réponse d'un de ces handlers : champ renommé (`name` ->
 * `label`, #1046), ajouté, retiré, ou de type modifié.
 *
 * Pourquoi : `defineCachedEventHandler` est en `swr: true` par défaut
 * (`nitropack/dist/runtime/internal/cache.mjs`). Une entrée expirée — ou dont
 * l'`integrity` ne correspond plus — est SERVIE TELLE QUELLE pendant que la
 * revalidation tourne ; si la revalidation échoue (base absente, erreur), elle
 * l'est indéfiniment. Sans version dans la clé, une entrée d'ancienne forme
 * est donc rendue au code qui attend la nouvelle (500 au SSR de
 * `/components/alert` après #1046). Avec une nouvelle version, la clé change :
 * l'ancienne entrée n'est plus lue et la requête recalcule la réponse.
 *
 * v2 (#1680) : les entrées du catalogue gagnent `tileCols`, `tileRows`, `tags`… et la catégorie
 * des composables devient dérivée ; une entrée v1 n'a pas ces champs.
 *
 * v3 (#1680) : les entrées gagnent `previewVariants`, `values` et `usedBy`, et la taille d'une tuile de
 * composant ne compte plus que les aperçus qui se rendent ; une entrée v2 n'a ni ces champs ni cette règle.
 *
 * v4 (#1680) : les entrées gagnent `highlight`, la taille suit les cartes v4 (plus de 2×2, aquarelle exigée) ; une entrée v3
 * n'a pas ce champ et porte l'ancienne règle de taille.
 *
 * v5 (#1680) : `tileCols` / `tileRows` / `highlight` laissent la place à `tileShapes` (formats possibles) et `highlightable` ;
 * le format affiché est tiré au rendu. Une entrée v4 porte l'ancien contrat.
 *
 * v6 (#1680) : `highlightable` disparaît (la mise en avant des cartes est supprimée, remplacée par les tuiles d'air posées
 * au rendu) ; une entrée v5 porte encore ce champ.
 *
 * v7 (intégration #1680–#1686, #1700) : les lignes exposed / cssVars / tokens des fiches sont normalisées
 * en IReferenceRow, les fiches de catégorie changent de forme et les voisins prev / next portent leur groupe
 * d'index et leur description ; une entrée v6 (listes seules) n'a pas ces formes.
 *
 * Inutile en revanche pour un changement qui ne modifie pas la forme (valeur
 * corrigée, requête optimisée) : le TTL suffit.
 */
export const REFERENCE_CACHE_FORMAT_VERSION = 'v7'

/**
 * Préfixe de stockage (unstorage) sous lequel Nitro écrit les entrées des
 * handlers en cache : `<base>:<group>:<name>:<clé>.json`, avec les valeurs par
 * défaut `base = /cache` et `group = nitro/handlers` de
 * `defineCachedEventHandler`, que les handlers ne surchargent pas. Mesuré en
 * dev : `.nuxt/cache/nitro/handlers/reference-doc/<clé>.json`.
 *
 * ⚠️ `useStorage('nitro:handlers')` (sans `cache:`) ne désigne PAS cet espace :
 * c'était la cause de l'invalidation admin sans effet (#1063).
 */
export const NITRO_HANDLERS_CACHE_STORAGE_BASE = 'cache:nitro:handlers'

/** Valeurs de l'option `name` des 5 handlers de référence — répertoire de leurs entrées dans le stockage. */
export const REFERENCE_CACHE_NAMES = {
    catalog: 'reference-catalog',
    doc: 'reference-doc',
    categories: 'reference-categories',
    neighbours: 'reference-neighbours',
    categoryTiles: 'reference-category-tiles'
} as const

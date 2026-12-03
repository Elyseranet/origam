<template>
  <article
    class="catalog-index"
    :data-cy="`page-${dataCy}`"
  >
    <enso-page-header
      category="catalog"
      :title-id="titleId"
    >
      <template #breadcrumb>
        <catalog-breadcrumb :kind="kind" />
      </template>

      <template #eyebrow>
        <span :data-cy="`${dataCy}-hero-badge`">{{ t('nav.sections.features', 'Features') }}</span>
      </template>

      <template #title>
        {{ title }}
      </template>

      <template #intro>
        {{ intro }}
      </template>

      <template #default>
        <catalog-search-phrase
          :model-value="filters.query"
          :placeholder="placeholder"
          :data-cy="dataCy"
          :uses="filters.uses"
          :uses-options="usesOptions"
          @update:model-value="setQuery"
          @update:uses="setUses"
        />
      </template>

      <template #seal>
        <enso-seal :value="total">
          <template #caption>
            {{ sealCaption }}
          </template>
        </enso-seal>
      </template>
    </enso-page-header>

    <enso-section
      class="catalog-index__section catalog-index__section--band"
      surface="overlay"
      after="header"
    >
      <origam-container class="catalog-index__body home-container">
        <catalog-category-band
          v-if="categories.length > 0"
          :categories="categories"
          :selected="filters.categories"
          :kind="kind"
          :data-cy="dataCy"
          @toggle="toggleCategory"
          @update:selected="setCategories"
        />

        <catalog-active-filters
          :filters="activeFilters"
          :kind="kind"
          :shown="visibleTiles.length"
          :total="total"
          :data-cy="dataCy"
          @remove="toggleTag"
          @clear="clear"
        />
      </origam-container>
    </enso-section>

    <enso-section
      class="catalog-index__section catalog-index__section--mosaic"
      surface="default"
      after="overlay"
    >
      <origam-container class="catalog-index__body home-container">
        <catalog-index-empty
          v-if="visibleTiles.length === 0"
          :title="emptyTitle"
          :description="t('catalog_index.empty_description', 'Nothing matches these filters. Remove one, or clear them all.')"
          :data-cy="`${dataCy}-empty`"
        />

        <catalog-mosaic
          v-else
          :tiles="visibleTiles"
          :kind="kind"
          :data-cy="dataCy"
          :active-tags="activeKeys"
          @tag="toggleTag"
        />
      </origam-container>
    </enso-section>

    <origam-container class="catalog-index__nav home-container">
      <catalog-prev-next :kind="kind" />
    </origam-container>
  </article>
</template>

<script setup lang="ts">
import { useCatalogIndex } from '~/composables/useCatalogIndex'
import { useT } from '~/composables/useT'
import type { ICatalogIndexLayoutProps, ICatalogIndexLayoutSlots } from '~/interfaces/catalog-index.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Gabarit commun des 8 listes du catalogue (#1680) : l'en-tête « Vallée » de la catégorie `catalog`
 * (eyebrow à marque dorée, phrase de recherche, sceau enso portant le total), la bande lavande des
 * catégories qui sont des filtres, puis la mosaïque. Aucun regroupement : tout est filtrable. Le texte
 * arrive déjà traduit, la page garde ses clés `t('…', '…')` littérales.
 ********************************************************/
const props = defineProps<ICatalogIndexLayoutProps>()

defineEmits([])

defineSlots<ICatalogIndexLayoutSlots>()

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur. Déclaré AVANT le premier `await` du script : après lui, Vue ne
 * sait plus à quelle instance l'exposition appartient (`vue/no-expose-after-await`).
 ********************************************************/
defineExpose({})

/*********************************************************
 * Données et filtres
 *
 * @description
 * L'état de filtrage vit dans l'URL (`?categorie=…&tag=…&q=…`) : voir `useCatalogIndex`.
 ********************************************************/
const {
    visibleTiles,
    categories,
    filters,
    activeFilters,
    activeKeys,
    total,
    setQuery,
    setCategories,
    setUses,
    usesOptions,
    toggleCategory,
    toggleTag,
    clear
} = await useCatalogIndex(props.kind)

/*********************************************************
 * Traduction
 *
 * @description
 * Le fil d'Ariane et la navigation vers la liste voisine (#1700) lisent `kind`,
 * comme sur les fiches : `CatalogBreadcrumb` et `CatalogPrevNext`.
 ********************************************************/
const { t } = useT()
</script>

<style scoped lang="scss">
.catalog-index {
    display: flex;
    flex-direction: column;

    &__section {
        &--band {
            --enso-section---padding-start: 6px;
            --enso-section---padding-end: 28px;
        }

        &--mosaic {
            --enso-section---padding-start: 30px;
            --enso-section---padding-end: 48px;
        }
    }

    &__body {
        --site-gutter: var(--home-gutter);
        --origam-container---max-width: calc(var(--home-container-max) + 2 * var(--site-gutter));

        display: grid;
        gap: 16px;
    }

    &__nav {
        --site-gutter: var(--home-gutter);
        --origam-container---width: 100%;
        --origam-container---max-width: calc(var(--home-container-max) + 2 * var(--site-gutter));

        padding-block: 40px;
    }
}
</style>

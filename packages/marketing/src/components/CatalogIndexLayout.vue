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
    </enso-page-header>

    <enso-section
      surface="overlay"
      after="header"
    >
      <origam-container class="catalog-index__body home-container">
        <slot name="default" />

        <div
          class="catalog-index__groups"
          :data-cy="`${dataCy}-grid`"
        >
          <slot name="groups" />
        </div>
      </origam-container>
    </enso-section>

    <origam-container class="catalog-index__nav home-container">
      <catalog-prev-next :kind="kind" />
    </origam-container>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useT } from '~/composables/useT'
import { CATALOG_CATEGORIES } from '~/consts/catalog-category.const'
import type { ICatalogIndexLayoutProps, ICatalogIndexLayoutSlots } from '~/interfaces/catalog-index.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Gabarit commun des 8 index du catalogue (#1585) : en-tête « Vallée » de la
 * catégorie `catalog`, puis le corps. Aucun décor au milieu des grilles : le
 * paysage vit dans l'en-tête et nulle part ailleurs. Le texte arrive déjà
 * traduit, la page garde ses clés `t('…', '…')` littérales.
 ********************************************************/
const props = defineProps<ICatalogIndexLayoutProps>()

defineEmits([])

defineSlots<ICatalogIndexLayoutSlots>()

/*********************************************************
 * Catégorie
 *
 * @description
 * Les huit index vivent dans la section « Fonctionnalités » de la navigation
 * (`nav.const.ts`) ; leur `dataCy` est le segment de leur route. Le fil d'Ariane
 * et la navigation vers la liste voisine (#1700) lisent la catégorie, comme sur
 * les fiches.
 ********************************************************/
const { t } = useT()

const kind = computed(() => CATALOG_CATEGORIES.find(item => item.route === `/${props.dataCy}`)?.kind ?? 'component')

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.catalog-index {
    display: flex;
    flex-direction: column;

    &__body {
        --site-gutter: var(--home-gutter);
        --origam-container---max-width: calc(var(--home-container-max) + 2 * var(--site-gutter));

        display: grid;
        gap: 32px;
    }

    &__nav {
        --site-gutter: var(--home-gutter);
        --origam-container---width: 100%;
        --origam-container---max-width: calc(var(--home-container-max) + 2 * var(--site-gutter));

        padding-block: 40px;
    }

    &__groups {
        display: grid;
        gap: 48px;
    }
}
</style>

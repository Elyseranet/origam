<template>
  <catalog-index-layout
    kind="type"
    :title="pageTitle"
    :intro="t('types.hero.subtitle', 'Every TypeScript type and enum used across origam props. Fully documented with definitions, accepted values and cross-references to the components that use them.')"
    :current="t('nav.types', 'Types')"
    title-id="types-title"
    data-cy="types"
    :placeholder="t('types.hero.phrase_placeholder', 'a type, a value…')"
    :seal-caption="t('types.hero.seal_caption', 'types and enums')"
    :empty-title="t('types.catalog.empty_title', 'No types found')"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useT } from '~/composables/useT'

const { t } = useT()

useSeoMeta({
    title: () => t('types.meta.title', 'API Types · origam design system'),
    description: () => t('types.meta.description', 'Browse TypeScript types and enums used across origam props. Click any type to see its definition, values and the components that use it.'),
    ogTitle: () => t('types.meta.title', 'API Types · origam design system'),
    ogDescription: () => t('types.meta.description', 'TypeScript types and enums used across origam props.')
})

/*********************************************************
 * Titre
 *
 * @description
 * Les textes existent déjà (`types.hero.*`) : le gabarit commun les reçoit traduits.
 ********************************************************/
const pageTitle = computed(() => `${t('types.hero.title_line1', 'API')} ${t('types.hero.title_line2', 'types.')}`)
</script>

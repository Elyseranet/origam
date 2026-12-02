<template>
  <catalog-index-layout
    kind="enum"
    :title="pageTitle"
    :intro="t('enums.hero.subtitle', 'Every TypeScript enum used across origam props. Fully documented with definitions, members and cross-references to the components that use them.')"
    :current="t('nav.enums', 'Enums')"
    title-id="enums-title"
    data-cy="enums"
    :placeholder="t('enums.hero.phrase_placeholder', 'an enum, a value…')"
    :seal-caption="t('enums.hero.seal_caption', 'enums')"
    :empty-title="t('enums.catalog.empty_title', 'No enums found')"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useT } from '~/composables/useT'

const { t } = useT()

useSeoMeta({
    title: () => t('enums.meta.title', 'API Enums · origam design system'),
    description: () => t('enums.meta.description', 'Browse TypeScript enums used across origam props. Click any enum to see its definition, members and the components that use it.'),
    ogTitle: () => t('enums.meta.title', 'API Enums · origam design system'),
    ogDescription: () => t('enums.meta.description', 'TypeScript enums used across origam props.')
})

/*********************************************************
 * Titre
 *
 * @description
 * Les textes existent déjà (`enums.hero.*`) : le gabarit commun les reçoit traduits.
 ********************************************************/
const pageTitle = computed(() => `${t('enums.hero.title_line1', 'API')} ${t('enums.hero.title_line2', 'enums.')}`)
</script>

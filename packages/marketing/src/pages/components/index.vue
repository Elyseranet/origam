<template>
  <catalog-index-layout
    kind="component"
    :title="pageTitle"
    :intro="t('components.hero.subtitle', 'Every component in origam is accessible, token-driven and themeable. Explore them by category, read the API and see them in action.')"
    :current="t('nav.components', 'Components')"
    title-id="components-title"
    data-cy="components"
    :placeholder="t('components.hero.phrase_placeholder', 'a name, a use…')"
    :seal-caption="t('components.hero.seal_caption', 'component families')"
    :empty-title="t('components.catalog.empty_title', 'No components found')"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useT } from '~/composables/useT'

const { t } = useT()

useSeoMeta({
    title: () => t('components.meta.title', 'Components · origam design system'),
    description: () => t('components.meta.description', 'Browse 218 accessible, token-driven Vue 3 components grouped by category. Click any component to see its API, props, emits, slots and live examples.'),
    ogTitle: () => t('components.meta.title', 'Components · origam design system'),
    ogDescription: () => t('components.meta.description', 'Browse 218 accessible, token-driven Vue 3 components grouped by category.')
})

/*********************************************************
 * Titre
 *
 * @description
 * Les textes existent déjà (`components.hero.*`) : le gabarit commun les reçoit traduits.
 ********************************************************/
const pageTitle = computed(() => `${t('components.hero.title_line1', 'Component')} ${t('components.hero.title_line2', 'catalogue.')}`)
</script>

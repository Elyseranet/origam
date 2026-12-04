<template>
  <catalog-index-layout
    kind="composable"
    :title="pageTitle"
    :intro="t('composables.hero.subtitle', 'Every origam composable is documented with its real TypeScript signature, parameters and return values — sourced directly from the DS source code.')"
    :current="t('nav.composables', 'Composables')"
    title-id="composables-title"
    data-cy="composables"
    :placeholder="t('composables.hero.phrase_placeholder', 'a name, a use…')"
    :seal-caption="t('composables.hero.seal_caption', 'composables')"
    :empty-title="t('composables.catalog.empty_title', 'No composables found')"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useT } from '~/composables/useT'

const { t } = useT()

useSeoMeta({
    title: () => t('composables.meta.title', 'Composables · origam design system'),
    description: () => t('composables.meta.description', 'Browse 80+ composables grouped by domain. Each exposes a documented signature, parameters, return values and usage examples.'),
    ogTitle: () => t('composables.meta.title', 'Composables · origam design system'),
    ogDescription: () => t('composables.meta.description', 'Browse 80+ composables grouped by domain.')
})

/*********************************************************
 * Titre
 *
 * @description
 * Les textes existent déjà (`composables.hero.*`) : le gabarit commun les reçoit traduits.
 ********************************************************/
const pageTitle = computed(() => `${t('composables.hero.title_line1', 'Composable')} ${t('composables.hero.title_line2', 'catalogue.')}`)
</script>

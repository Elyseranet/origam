<template>
  <catalog-index-layout
    kind="util"
    :title="pageTitle"
    :intro="t('utils.hero.subtitle', 'Every origam utility helper is documented with its real TypeScript signature, parameters and return value — sourced directly from the DS source code.')"
    :current="t('nav.utils', 'Utils')"
    title-id="utils-title"
    data-cy="utils"
    :placeholder="t('utils.hero.phrase_placeholder', 'a util, a use…')"
    :seal-caption="t('utils.hero.seal_caption', 'utils')"
    :empty-title="t('utils.catalog.empty_title', 'No utils found')"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useT } from '~/composables/useT'

const { t } = useT()

useSeoMeta({
    title: () => t('utils.meta.title', 'Utils · origam design system'),
    description: () => t('utils.meta.description', 'Browse the origam utility helpers grouped by category. Each exposes a documented signature, parameters, return value and usage examples.'),
    ogTitle: () => t('utils.meta.title', 'Utils · origam design system'),
    ogDescription: () => t('utils.meta.description', 'Utility helpers used across the origam design system.')
})

/*********************************************************
 * Titre
 *
 * @description
 * Les textes existent déjà (`utils.hero.*`) : le gabarit commun les reçoit traduits.
 ********************************************************/
const pageTitle = computed(() => `${t('utils.hero.title_line1', 'Util')} ${t('utils.hero.title_line2', 'catalogue.')}`)
</script>

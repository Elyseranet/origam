<template>
  <catalog-index-layout
    kind="const"
    :title="pageTitle"
    :intro="t('consts.hero.subtitle', 'Every SCREAMING_SNAKE_CASE constant exported by origam. Fully documented with definitions, values and cross-references to the parts of the DS that use them.')"
    :current="t('nav.consts', 'Constants')"
    title-id="consts-title"
    data-cy="consts"
    :placeholder="t('consts.hero.phrase_placeholder', 'a constant, a value…')"
    :seal-caption="t('consts.hero.seal_caption', 'constants')"
    :empty-title="t('consts.catalog.empty_title', 'No constants found')"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useT } from '~/composables/useT'

const { t } = useT()

useSeoMeta({
    title: () => t('consts.meta.title', 'Constants · origam design system'),
    description: () => t('consts.meta.description', 'Browse the SCREAMING_SNAKE_CASE constants exported by origam. Click any constant to see its definition, values and the parts of the DS that use it.'),
    ogTitle: () => t('consts.meta.title', 'Constants · origam design system'),
    ogDescription: () => t('consts.meta.description', 'Constants exported across the origam design system.')
})

/*********************************************************
 * Titre
 *
 * @description
 * Les textes existent déjà (`consts.hero.*`) : le gabarit commun les reçoit traduits.
 ********************************************************/
const pageTitle = computed(() => `${t('consts.hero.title_line1', 'API')} ${t('consts.hero.title_line2', 'constants.')}`)
</script>

<template>
  <catalog-index-layout
    kind="directive"
    :title="pageTitle"
    :intro="t('directives.hero.subtitle', 'Six runtime directives that extend any Vue template. From click-outside detection to ripple effects, swipe gestures, viewport tracking, hover classes, and WCAG contrast enforcement.')"
    :current="t('nav.directives', 'Directives')"
    title-id="directives-title"
    data-cy="directives"
    :placeholder="t('directives.hero.phrase_placeholder', 'a directive, a use…')"
    :seal-caption="t('directives.hero.seal_caption', 'directives')"
    :empty-title="t('directives.catalog.empty_title', 'No directives found')"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useT } from '~/composables/useT'

const { t } = useT()

useSeoMeta({
    title: () => t('directives.meta.title', 'Directives · origam design system'),
    description: () => t('directives.meta.description', 'Six runtime directives that extend Vue templates with click-outside detection, contrast enforcement, hover classes, intersection tracking, ripple effects, and touch/swipe gestures.'),
    ogTitle: () => t('directives.meta.title', 'Directives · origam design system'),
    ogDescription: () => t('directives.meta.description', 'Six runtime directives that extend Vue templates with click-outside detection, contrast enforcement, hover classes, intersection tracking, ripple effects, and touch/swipe gestures.')
})

/*********************************************************
 * Titre
 *
 * @description
 * Les textes existent déjà (`directives.hero.*`) : le gabarit commun les reçoit traduits.
 ********************************************************/
const pageTitle = computed(() => `${t('directives.hero.title_line1', 'Template')} ${t('directives.hero.title_line2', 'directives.')}`)
</script>

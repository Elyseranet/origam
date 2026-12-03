<template>
  <catalog-index-layout
    kind="interface"
    :title="pageTitle"
    :intro="t('interfaces.hero.subtitle', 'Every prop interface used across origam components. Fully documented with definitions, properties, extends chains and cross-references to the components that use them.')"
    :current="t('nav.interfaces', 'Interfaces')"
    title-id="interfaces-title"
    data-cy="interfaces"
    :placeholder="t('interfaces.hero.phrase_placeholder', 'an interface, a prop…')"
    :seal-caption="t('interfaces.hero.seal_caption', 'interfaces')"
    :empty-title="t('interfaces.catalog.empty_title', 'No interfaces found')"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useT } from '~/composables/useT'

const { t } = useT()

useSeoMeta({
    title: () => t('interfaces.meta.title', 'API Interfaces · origam design system'),
    description: () => t('interfaces.meta.description', 'Browse TypeScript prop interfaces used across origam components. Click any interface to see its definition, properties and the components that use it.'),
    ogTitle: () => t('interfaces.meta.title', 'API Interfaces · origam design system'),
    ogDescription: () => t('interfaces.meta.description', 'TypeScript prop interfaces used across origam components.')
})

/*********************************************************
 * Titre
 *
 * @description
 * Les textes existent déjà (`interfaces.hero.*`) : le gabarit commun les reçoit traduits.
 ********************************************************/
const pageTitle = computed(() => `${t('interfaces.hero.title_line1', 'API')} ${t('interfaces.hero.title_line2', 'interfaces.')}`)
</script>

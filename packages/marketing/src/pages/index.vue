<template>
  <article class="home">
    <home-hero />

    <home-proof
      id="proof"
      data-cy="section-proof"
    />

    <home-benefits
      id="benefits"
      data-cy="section-benefits"
    />

    <home-playground
      id="playground"
      data-cy="section-playground"
    />

    <home-library
      id="library"
      data-cy="section-library"
    />

    <home-themes
      id="themes"
      data-cy="section-themes"
    />
  </article>
</template>

<script setup lang="ts">
import { BUILD_STATS } from '~/consts/build-stats.const'
import { useT } from '~/composables/useT'

const { t } = useT()

definePageMeta({ ctaSurface: 'sunken' })

useSeoMeta({
    title: () => t('home.meta.title', 'The Vue 3 design system that folds to your brand'),
    description: () => t('home.meta.description', `${ BUILD_STATS.componentFamilies } Vue 3 component families, from forms to charts. A theme is one object: you set props first, then tokens. MIT licensed.`, { families: BUILD_STATS.componentFamilies }),
    ogTitle: () => t('home.meta.title', 'The Vue 3 design system that folds to your brand'),
    ogDescription: () => t('home.meta.description', `${ BUILD_STATS.componentFamilies } Vue 3 component families, from forms to charts. A theme is one object: you set props first, then tokens. MIT licensed.`, { families: BUILD_STATS.componentFamilies })
})
</script>

<style scoped lang="scss">
.home {
    display: flex;
    flex-direction: column;
    --home-hero-fade: var(--origam-color__surface---default);
}
</style>

<template>
  <article
    class="wireframe-page"
    data-cy="page-wireframe"
  >
    <enso-page-header
      category="catalog"
      title-id="wireframe-title"
    >
      <template #breadcrumb>
        <origam-breadcrumb
          :items="breadcrumbItems"
          divider="/"
          :border="0"
          data-cy="wireframe-breadcrumb"
        />
      </template>

      <template #eyebrow>
        <span data-cy="wireframe-hero-badge">{{ t('wireframe.hero.badge', '6 layouts — 100% origam') }}</span>
      </template>

      <template #title>
        {{ t('wireframe.hero.title_line1', 'Wireframes') }}
        {{ t('wireframe.hero.title_line2', 'with origam.') }}
      </template>

      <template #intro>
        {{ t('wireframe.hero.subtitle', 'Complete UI layouts built exclusively with origam components. No custom HTML, no raw CSS hacks — just the design system doing what it\'s designed for.') }}
      </template>
    </enso-page-header>

    <enso-section
      surface="overlay"
      after="header"
      class="wireframe-gallery"
      aria-labelledby="wireframe-gallery-title"
      data-cy="wireframe-gallery"
    >
      <origam-container class="wireframe-gallery__inner home-container">
        <header class="wireframe-gallery__header">
          <p class="home-eyebrow">
            {{ t('wireframe.gallery.eyebrow', 'LAYOUT PATTERNS') }}
          </p>

          <enso-section-title
            id="wireframe-gallery-title"
            tag="h2"
          >
            {{ t('wireframe.gallery.title', 'Ready-made layouts.') }}
          </enso-section-title>

          <p class="wireframe-section__subtitle">
            {{ t('wireframe.gallery.subtitle', 'Each wireframe below is a live render — not an image. Resize, inspect and copy the markup.') }}
          </p>
        </header>

        <catalog-mosaic
          :tiles="tiles"
          kind="component"
          data-cy="wireframe"
          :active-tags="[]"
        >
          <template #preview="{ tile }">
            <wireframe-preview
              :id="tile.slug"
              :data-cy="`wireframe-preview-${tile.slug}`"
            />
          </template>
        </catalog-mosaic>
      </origam-container>
    </enso-section>
  </article>
</template>

<script setup lang="ts">
import { useT } from '~/composables/useT'
import { useWireframeTiles } from '~/composables/useWireframeTiles'

const { t } = useT()
const { localeHref } = useLocaleHref()
const { tiles } = useWireframeTiles()

definePageMeta({ ctaSurface: 'overlay' })

const breadcrumbItems = computed(() => [
    { title: t('nav.home', 'Home'), to: localeHref('/') },
    { title: t('wireframe.hero.title_line1', 'Wireframes') }
])
useSeoMeta({
    title: () => t('wireframe.meta.title', 'Wireframes · origam design system'),
    description: () => t('wireframe.meta.description', 'See complete UI layouts — dashboard, auth, settings, pricing and more — built entirely with origam components. No custom HTML, just the DS.'),
    ogTitle: () => t('wireframe.meta.title', 'Wireframes · origam design system'),
    ogDescription: () => t('wireframe.meta.description', 'See complete UI layouts built entirely with origam components.')
})
</script>

<style scoped lang="scss">
.wireframe-page {
    --site-gutter: var(--home-gutter);

    display: flex;
    flex-direction: column;
}

.wireframe-section {
    &__subtitle {
        margin: var(--origam-space---4, 1rem) 0 0;
        max-inline-size: 42rem;
        font-size: var(--origam-font__size---xl, 1.125rem);
        line-height: 1.65;
        color: var(--origam-color__text---secondary, #525252);
    }
}

.wireframe-gallery {
    &__inner {
        --origam-container---max-width: calc(var(--home-container-max) + 2 * var(--site-gutter));
    }

    &__header {
        margin-block-end: var(--origam-space---12, 3rem);
    }
}
</style>

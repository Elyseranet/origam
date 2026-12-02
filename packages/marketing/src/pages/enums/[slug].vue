<template>
  <article
    class="enum-detail home"
    :data-cy="`page-enum-${slug}`"
  >
    <div
      v-if="!displayDoc"
      class="enum-detail-not-found"
      data-cy="enum-not-found"
    >
      <origam-container class="enum-detail-not-found__inner">
        <origam-avatar
          icon="mdi-help-circle-outline"
          color="warning"
          size="64"
          aria-hidden="true"
        />

        <origam-title
          tag="h1"
          class="enum-detail-not-found__title"
        >
          {{ t('enums.detail.not_found.title', 'Enum not found') }}
        </origam-title>

        <p class="enum-detail-not-found__desc">
          {{ t('enums.detail.not_found.desc', 'No enum matches the slug') }}
          <origam-code
            :code="slug"
            lang="plaintext"
            compact
            class="enum-detail-not-found__slug-code"
          />
        </p>

        <origam-btn
          href="/enums"
          prepend-icon="mdi-arrow-left"
          variant="tonal"
          color="primary"
          data-cy="enum-not-found-back"
        >
          {{ t('enums.detail.not_found.back', 'Back to catalogue') }}
        </origam-btn>
      </origam-container>
    </div>

    <template v-else>
      <enso-page-header
        category="catalog"
        title-id="enum-title"
      >
        <template #breadcrumb>
          <catalog-breadcrumb
            kind="enum"
            :name="enumName"
          />
        </template>

        <template #eyebrow>
          {{ t('nav.enums', 'Enums') }}
        </template>

        <template #title>
          {{ enumName }}
        </template>

        <template
          v-if="enumDescKey || enumDescFallback"
          #intro
        >
          {{ t(enumDescKey, enumDescFallback) }}
        </template>

        <template #default>
          <div class="enum-hero__chips">
            <origam-chip
              color="secondary"
              size="small"
              variant="outlined"
              class="enum-hero__kind-chip"
            >
              {{ t('enums.kind.enum', 'enum') }}
            </origam-chip>

            <origam-chip
              v-if="enumCategory"
              size="small"
              variant="tonal"
              class="enum-hero__category-chip"
            >
              {{ enumCategory }}
            </origam-chip>
          </div>

          <div class="enum-hero__bottom">
            <nav
              v-if="displayDoc?.sourceFile"
              class="enum-hero__actions"
              :aria-label="t('enums.detail.external_links_label', 'External resources')"
            >
              <origam-btn
                :href="sourceUrl"
                target="_blank"
                rel="noopener noreferrer"
                variant="text"
                size="small"
                prepend-icon="mdi-github"
                data-cy="enum-source-link"
              >
                {{ t('enums.detail.hero.source_label', 'Source') }}
              </origam-btn>
            </nav>

            <catalog-import-button
              v-if="displayDoc?.importStatement"
              :statement="displayDoc.importStatement"
              :data-cy="`enum-import-btn-${slug}`"
            />
          </div>
        </template>
      </enso-page-header>

      <catalog-fiche
        :sections="tocSections"
        category="enum"
      >
        <catalog-band
          id="section-definition"
          class="enum-definition"
          :eyebrow="t('catalog_fiche.definition_eyebrow', 'What it is')"
          :title="t('enums.detail.definition.title', 'Definition')"
          :lead="t('catalog_fiche.definition_lead', 'What this is and where it is used. The TypeScript declaration stays one click away.')"
          data-cy="enum-definition"
        >

          <catalog-definition
            v-if="displayDoc?.definition"
            :summary="definitionSummary"
            :code="displayDoc.definition"
            data-cy="enum-definition-code"
          />

          <div
            v-else
            class="enum-definition__no-doc"
          >
            <origam-card class="enum-no-doc__card">
              <template #default>
                <div class="enum-no-doc__inner">
                  <origam-icon
                    icon="mdi-book-open-page-variant-outline"
                    color="primary"
                    class="enum-no-doc__icon"
                    aria-hidden="true"
                  />
                  <origam-title
                    tag="h3"
                    class="enum-no-doc__title"
                  >
                    {{ t('enums.detail.no_doc.title', 'Documentation coming soon') }}
                  </origam-title>
                  <p class="enum-no-doc__desc">
                    {{ t('enums.detail.no_doc.desc', 'The detailed API reference for this enum is being written.') }}
                  </p>
                </div>
              </template>
            </origam-card>
          </div>
        </catalog-band>

        <catalog-band
          v-if="hasValues"
          id="section-values"
          class="enum-values"
          :eyebrow="t('enums.detail.values.eyebrow', 'Members')"
          :title="t('enums.detail.values.title', 'Members')"
          :lead="t('enums.detail.values.desc', 'All members of this enum. Click a value to copy it to clipboard.')"
          data-cy="enum-values"
        >

          <row-list
            :items="displayDoc?.values ?? []"
            row-prefix="enum-value"
            data-cy="enum-values-list"
          />
        </catalog-band>

        <catalog-band
          v-if="hasUsedBy"
          id="section-used-by"
          class="enum-used-by"
          :eyebrow="t('enums.detail.used_by.eyebrow', 'Ecosystem')"
          :title="t('enums.detail.used_by.title', 'Used by')"
          :lead="t('enums.detail.used_by.desc', 'Components and props that accept this enum as a value.')"
          data-cy="enum-used-by"
        >

          <p
            class="catalog-used-by__count"
            aria-live="polite"
            data-cy="enum-used-by-count"
          >
            {{ usedBy.countLabel.value }}
          </p>

          <origam-grid
            tag="ul"
            columns="repeat(auto-fill, minmax(200px, 1fr))"
            gap="1rem"
            class="enum-used-by__grid"
            data-cy="enum-used-by-grid"
          >
            <origam-grid-item
              v-for="ref in usedBy.shown.value"
              :key="`${ref.slug}-${ref.propName}`"
              tag="li"
              class="enum-used-by__item"
            >
              <nuxt-link
                :to="localeHref(`/components/${ref.slug}`)"
                class="enum-used-by__link"
                :aria-label="`${ref.name} — prop: ${ref.propName}`"
                :data-cy="`enum-used-by-card-${ref.slug}`"
              >
                <origam-card class="enum-used-by__card">
                  <template #default>
                    <div class="enum-used-by__card-inner">
                      <div class="enum-used-by__card-head">
                        <origam-title
                          tag="h3"
                          class="enum-used-by__card-name"
                        >
                          {{ ref.name }}
                        </origam-title>

                        <origam-icon
                          icon="mdi-arrow-right"
                          size="16"
                          class="enum-used-by__card-arrow"
                          aria-hidden="true"
                        />
                      </div>

                      <p class="enum-used-by__card-prop">
                        <origam-code
                          :code="`prop: ${ref.propName}`"
                          lang="plaintext"
                          compact
                          :copyable="false"
                          class="enum-used-by__card-prop-code"
                        />
                      </p>
                    </div>
                  </template>
                </origam-card>
              </nuxt-link>
            </origam-grid-item>
          </origam-grid>

          <origam-btn
            v-if="usedBy.isCollapsible.value"
            variant="text"
            size="small"
            :append-icon="usedBy.isOpen.value ? 'mdi-chevron-up' : 'mdi-chevron-down'"
            :aria-expanded="usedBy.isOpen.value"
            data-cy="enum-used-by-toggle"
            @click="usedBy.toggle"
          >
            {{ usedBy.toggleLabel.value }}
          </origam-btn>
        </catalog-band>

        <catalog-band
          v-if="hasExamples"
          id="section-examples"
          class="enum-examples"
          :eyebrow="t('enums.detail.examples.eyebrow', 'Usage')"
          :title="t('enums.detail.examples.title', 'Examples')"
          :lead="t('enums.detail.examples.desc', 'Ready-to-paste code snippets using this enum.')"
          data-cy="enum-examples"
        >

          <div class="enum-examples__list">
            <div
              v-for="example in displayDoc?.examples"
              :key="example.titleFallback"
              class="enum-examples__item"
              :data-cy="`enum-example-${example.titleFallback.toLowerCase().replace(/[^a-z0-9]/g, '-')}`"
            >
              <origam-title
                tag="h3"
                class="enum-examples__item-title"
              >
                {{ t(example.titleKey, example.titleFallback) }}
              </origam-title>

              <origam-code
                :code="example.code"
                :lang="example.lang"
                copyable
                :line-numbers="true"
                class="enum-examples__code"
              />
            </div>
          </div>
        </catalog-band>
        <catalog-band
          v-if="hasRelatedCategories"
          id="section-ecosystem"
          :eyebrow="t('catalog_fiche.ecosystem_eyebrow', 'Ecosystem')"
          :title="t('catalog_fiche.ecosystem_title', 'The same subject in the other categories')"
          data-cy="catalog-ecosystem"
        >
          <catalog-related-categories
            kind="enum"
            :slug="slug"
          />
        </catalog-band>
      </catalog-fiche>

      <origam-container class="home-container">
        <catalog-prev-next
          kind="enum"
          :slug="slug"
        />
      </origam-container>
    </template>
  </article>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import { useRoute } from 'vue-router'
import { useT } from '~/composables/useT'
import { useReferenceDoc } from '~/composables/useApiReference'
import { useUsedBy } from '~/composables/useUsedBy'
import { useLocaleHref } from '~/composables/useLocaleHref'
import { catalogDefinitionSummary } from '~/utils/catalog-definition.util'
import { useCatalogRelatedCategories } from '~/composables/useCatalogRelatedCategories'
import { githubSourceUrl } from '~/utils/github-source.util'
import type { IEnumDoc } from '~/interfaces/enums-catalog.interface'

const { t, tn } = useT()
const { localeHref } = useLocaleHref()
const route = useRoute()

const slug = computed(() => route.params.slug as string)

const { data: displayDoc } = await useReferenceDoc<IEnumDoc>('enum', slug)

/** §5.2-A — ce que c'est, en clair, composé depuis les données de la fiche. */
const definitionSummary = computed(() => (displayDoc.value ? catalogDefinitionSummary('enum', displayDoc.value, t, tn) : ''))

/** §5.3 — tout jusqu'à 12 références, au-delà « 12 sur N » + « Voir les N ». */
const usedBy = useUsedBy(computed(() => displayDoc.value?.usedBy))
const relatedProps = reactive({ kind: 'enum' as const, slug })
const { hasRelated: hasRelatedCategories } = useCatalogRelatedCategories(relatedProps)
const sourceUrl = computed(() => githubSourceUrl(displayDoc.value?.sourceFile ?? ''))

const hasValues   = computed(() => (displayDoc.value?.values?.length ?? 0) > 0)
const hasExamples = computed(() => (displayDoc.value?.examples?.length ?? 0) > 0)
const hasUsedBy   = computed(() => (displayDoc.value?.usedBy?.length ?? 0) > 0)

const enumName         = computed(() => displayDoc.value?.name ?? slug.value)
const enumCategory     = computed(() => displayDoc.value?.category ?? '')
const enumDescKey      = computed(() => displayDoc.value?.descriptionKey ?? '')
const enumDescFallback = computed(() => displayDoc.value?.descriptionFallback ?? '')

const tocSections = computed(() => {
    const sections: { id: string; label: string }[] = []
    sections.push({ id: 'section-definition', label: t('enums.detail.definition.title', 'Definition') })
    if (hasValues.value)   sections.push({ id: 'section-values',   label: t('enums.detail.values.title', 'Members') })
    if (hasUsedBy.value)   sections.push({ id: 'section-used-by',  label: t('enums.detail.used_by.title', 'Used by') })
    if (hasExamples.value) sections.push({ id: 'section-examples', label: t('enums.detail.examples.title', 'Examples') })
    if (hasRelatedCategories.value) sections.push({ id: 'section-ecosystem', label: t('catalog_fiche.ecosystem_eyebrow', 'Ecosystem') })
    return sections
})

useSeoMeta({
    title: () => t('enums.detail.meta.title', `${enumName.value} · origam API enums`, { name: enumName.value }),
    description: () => t(enumDescKey.value, enumDescFallback.value),
    ogTitle: () => t('enums.detail.meta.title', `${enumName.value} · origam API enums`, { name: enumName.value }),
    ogDescription: () => t(enumDescKey.value, enumDescFallback.value),
})
</script>

<style scoped lang="scss">
.enum-detail {
    display: flex;
    flex-direction: column;
    min-block-size: 60vh;

}

.enum-detail-not-found {
    &__inner {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--origam-space---6, 1.5rem);
        padding-block: var(--origam-space---24, 6rem);
        text-align: center;
    }

    &__title {
        display: block;
        font-size: var(--origam-font-size---section, 2rem);
        font-weight: var(--origam-font__weight---bold, 700);
        color: var(--origam-color__text---primary);
        margin: 0;
    }

    &__desc {
        margin: 0;
        font-size: var(--origam-font__size---lg, 1rem);
        color: var(--origam-color__text---secondary);
        display: flex;
        align-items: center;
        gap: var(--origam-space---2, 0.5rem);
        flex-wrap: wrap;
        justify-content: center;
    }

    &__slug-code {
        display: inline-flex;
    }
}

.enum-hero {
    &__chips {
        display: flex;
        align-items: center;
        gap: var(--origam-space---2, 0.5rem);
        flex-wrap: wrap;
    }

    &__kind-chip {
        font-family: var(--origam-font__family---mono, monospace);
        font-size: 0.625rem;
        letter-spacing: 0.05em;
        text-transform: uppercase;
    }

    &__category-chip {
        font-size: var(--origam-font__size---sm, 0.75rem);
    }

    &__bottom {
        display: flex;
        align-items: center;
        gap: var(--origam-space---4, 1rem);
        flex-wrap: wrap;
    }

    &__actions {
        display: flex;
        gap: var(--origam-space---2, 0.5rem);
        flex-wrap: wrap;
    }
}

.enum-definition {
    &__code-wrap {
        overflow-x: auto;
    }
}

.enum-no-doc {
    &__card {
        max-inline-size: 40rem;
    }

    &__inner {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--origam-space---4, 1rem);
        padding: var(--origam-space---8, 2rem);
        text-align: center;
    }

    &__icon {
        font-size: 2.5rem;
    }

    &__title {
        display: block;
        font-size: var(--origam-font__size---lg, 1rem);
        font-weight: 700;
        color: var(--origam-color__text---primary);
        margin: 0;
    }

    &__desc {
        margin: 0;
        font-size: var(--origam-font__size---md, 0.875rem);
        color: var(--origam-color__text---secondary);
    }
}

.enum-values {
    &__list {
        display: flex;
        flex-direction: column;
        gap: 0;
    }

    &__item {
        display: grid;
        grid-template-columns: minmax(0, 240px) 1fr;
        gap: var(--origam-space---4, 1rem);
        padding-block: var(--origam-space---3, 0.75rem);
        border-block-end: 1px solid var(--origam-color__border---subtle);
        align-items: start;

        &:first-child {
            border-block-start: 1px solid var(--origam-color__border---subtle);
        }

        @media (max-width: 600px) {
            grid-template-columns: 1fr;
            gap: var(--origam-space---2, 0.5rem);
        }
    }

    &__dt {
        display: flex;
        align-items: center;
    }

    &__copy-btn {
        font-family: var(--origam-font__family---mono, monospace);
        display: inline-flex;
        align-items: center;
        gap: var(--origam-space---2, 0.5rem);
        --origam-btn---font-size: var(--origam-font__size---md, 0.875rem);
    }

    &__value-mono {
        font-family: var(--origam-font__family---mono, monospace);
        font-size: var(--origam-font__size---md, 0.875rem);
        font-weight: 600;
        color: var(--origam-color__action--primary---fgSubtle);
    }

    &__copy-icon {
        opacity: 0.5;
        flex-shrink: 0;
    }

    &__dd {
        margin: 0;
        font-size: var(--origam-font__size---md, 0.875rem);
        line-height: 1.6;
        color: var(--origam-color__text---secondary);
        padding-block-start: var(--origam-space---1, 0.25rem);
    }
}

.enum-used-by {
    &__grid {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    &__item {
        list-style: none;
    }

    &__link {
        display: flex;
        flex-direction: column;
        block-size: 100%;
        text-decoration: none;
        color: inherit;
        border-radius: var(--origam-radius---lg, 12px);

        &:hover .enum-used-by__card {
            transform: translateY(-2px);
            box-shadow: var(--origam-shadow---md);
        }

        &:focus-visible {
            outline: 2px solid var(--origam-color__action--primary---bg);
            outline-offset: 2px;
        }
    }

    &__card {
        block-size: 100%;
        transition: transform 0.15s ease, box-shadow 0.15s ease;
    }

    &__card-inner {
        padding: var(--origam-space---4, 1rem);
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---2, 0.5rem);
    }

    &__card-head {
        display: flex;
        align-items: center;
        gap: var(--origam-space---2, 0.5rem);
    }

    &__card-name {
        display: block;
        flex: 1;
        font-size: var(--origam-font__size---lg, 1rem);
        font-weight: 600;
        font-family: var(--origam-font__family---mono, monospace);
        color: var(--origam-color__text---primary);
        margin: 0;
    }

    &__card-arrow {
        flex-shrink: 0;
        color: var(--origam-color__text---tertiary);
    }

    &__card-prop {
        margin: 0;
    }

    &__card-prop-code {
        display: inline-flex;
    }
}

.enum-examples {
    &__list {
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---8, 2rem);
    }

    &__item-title {
        display: block;
        font-size: var(--origam-font__size---lg, 1rem);
        font-weight: 600;
        color: var(--origam-color__text---primary);
        margin: 0 0 var(--origam-space---3, 0.75rem);
    }
}

  .catalog-used-by__count {
    margin: 0 0 var(--origam-space---3, 0.75rem);
    font-size: var(--origam-font__size---md, 0.875rem);
    font-weight: 600;
    color: var(--origam-color__text---secondary);
  }
</style>

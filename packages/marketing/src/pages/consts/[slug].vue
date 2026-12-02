<template>
  <article
    class="const-detail home"
    :data-cy="`page-const-${slug}`"
  >
    <div
      v-if="!displayDoc"
      class="const-detail-not-found"
      data-cy="const-not-found"
    >
      <origam-container class="const-detail-not-found__inner">
        <origam-avatar
          icon="mdi-help-circle-outline"
          color="warning"
          size="64"
          aria-hidden="true"
        />

        <origam-title
          tag="h1"
          class="const-detail-not-found__title"
        >
          {{ t('consts.detail.not_found.title', 'Constant not found') }}
        </origam-title>

        <p class="const-detail-not-found__desc">
          {{ t('consts.detail.not_found.desc', 'No constant matches the slug') }}
          <origam-code
            :code="slug"
            lang="plaintext"
            compact
            class="const-detail-not-found__slug-code"
          />
        </p>

        <origam-btn
          href="/consts"
          prepend-icon="mdi-arrow-left"
          variant="tonal"
          color="primary"
          data-cy="const-not-found-back"
        >
          {{ t('consts.detail.not_found.back', 'Back to catalogue') }}
        </origam-btn>
      </origam-container>
    </div>

    <template v-else>
      <enso-page-header
        category="catalog"
        title-id="const-title"
      >
        <template #breadcrumb>
          <catalog-breadcrumb
            kind="const"
            :name="constName"
          />
        </template>

        <template #eyebrow>
          {{ t('nav.consts', 'Constants') }}
        </template>

        <template #title>
          {{ constName }}
        </template>

        <template
          v-if="constDescKey || constDescFallback"
          #intro
        >
          {{ t(constDescKey, constDescFallback) }}
        </template>

        <template #default>
          <div class="const-hero__chips">
            <origam-chip
              color="secondary"
              size="small"
              variant="outlined"
              class="const-hero__kind-chip"
            >
              {{ t('consts.kind.const', 'const') }}
            </origam-chip>

            <origam-chip
              v-if="constCategory"
              size="small"
              variant="tonal"
              class="const-hero__category-chip"
            >
              {{ constCategory }}
            </origam-chip>
          </div>

          <div class="const-hero__bottom">
            <nav
              v-if="displayDoc?.sourceFile"
              class="const-hero__actions"
              :aria-label="t('consts.detail.external_links_label', 'External resources')"
            >
              <origam-btn
                :href="sourceUrl"
                target="_blank"
                rel="noopener noreferrer"
                variant="text"
                size="small"
                prepend-icon="mdi-github"
                data-cy="const-source-link"
              >
                {{ t('consts.detail.hero.source_label', 'Source') }}
              </origam-btn>
            </nav>

            <catalog-import-button
              v-if="displayDoc?.importStatement"
              :statement="displayDoc.importStatement"
              :data-cy="`const-import-btn-${slug}`"
            />
          </div>
        </template>
      </enso-page-header>

      <catalog-fiche
        :sections="tocSections"
        category="const"
      >
        <catalog-band
          id="section-definition"
          class="const-definition"
          :eyebrow="t('catalog_fiche.definition_eyebrow', 'What it is')"
          :title="t('consts.detail.definition.title', 'Definition')"
          :lead="t('catalog_fiche.definition_lead', 'What this is and where it is used. The TypeScript declaration stays one click away.')"
          data-cy="const-definition"
        >

          <catalog-definition
            v-if="displayDoc?.definition"
            :summary="definitionSummary"
            :code="displayDoc.definition"
            data-cy="const-definition-code"
          />

          <div
            v-if="hasValue"
            class="const-definition__scalar"
            data-cy="const-scalar-value"
          >
            <p class="const-definition__scalar-label">
              {{ t('consts.detail.definition.value_label', 'Resolved value') }}
            </p>
            <origam-code
              :code="displayDoc?.value ?? ''"
              lang="typescript"
              compact
              copyable
              class="const-definition__scalar-code"
            />
          </div>
        </catalog-band>

        <catalog-band
          v-if="hasValues"
          id="section-values"
          class="const-values"
          :eyebrow="t('consts.detail.values.eyebrow', 'Entries')"
          :title="t('consts.detail.values.title', 'Values')"
          :lead="t('consts.detail.values.desc', 'All entries in this constant. Click a value to copy it to clipboard.')"
          data-cy="const-values"
        >

          <row-list
            :items="displayDoc?.values ?? []"
            row-prefix="const-value"
            data-cy="const-values-list"
          />
        </catalog-band>

        <catalog-band
          v-if="hasUsedBy"
          id="section-used-by"
          class="const-used-by"
          :eyebrow="t('consts.detail.used_by.eyebrow', 'Ecosystem')"
          :title="t('consts.detail.used_by.title', 'Used by')"
          :lead="t('consts.detail.used_by.desc', 'Composables and components that consume this constant.')"
          data-cy="const-used-by"
        >

          <p
            class="catalog-used-by__count"
            aria-live="polite"
            data-cy="const-used-by-count"
          >
            {{ usedBy.countLabel.value }}
          </p>

          <origam-grid
            tag="ul"
            columns="repeat(auto-fill, minmax(200px, 1fr))"
            gap="1rem"
            class="const-used-by__grid"
            data-cy="const-used-by-grid"
          >
            <origam-grid-item
              v-for="ref in usedBy.shown.value"
              :key="ref.name"
              tag="li"
              class="const-used-by__item"
            >
              <component
                :is="ref.tag"
                :to="ref.to"
                class="const-used-by__link"
                :aria-label="ref.name"
                :data-cy="`const-used-by-card-${ref.name}`"
              >
                <origam-card class="const-used-by__card">
                  <template #default>
                    <div class="const-used-by__card-inner">
                      <origam-title
                        tag="h3"
                        class="const-used-by__card-name"
                      >
                        {{ ref.name }}
                      </origam-title>

                      <origam-icon
                        v-if="ref.linkable"
                        icon="mdi-arrow-right"
                        size="16"
                        class="const-used-by__card-arrow"
                        aria-hidden="true"
                      />
                    </div>
                  </template>
                </origam-card>
              </component>
            </origam-grid-item>
          </origam-grid>

          <origam-btn
            v-if="usedBy.isCollapsible.value"
            variant="text"
            size="small"
            :append-icon="usedBy.isOpen.value ? 'mdi-chevron-up' : 'mdi-chevron-down'"
            :aria-expanded="usedBy.isOpen.value"
            data-cy="const-used-by-toggle"
            @click="usedBy.toggle"
          >
            {{ usedBy.toggleLabel.value }}
          </origam-btn>
        </catalog-band>

        <catalog-band
          v-if="hasExamples"
          id="section-examples"
          class="const-examples"
          :eyebrow="t('consts.detail.examples.eyebrow', 'Usage')"
          :title="t('consts.detail.examples.title', 'Examples')"
          :lead="t('consts.detail.examples.desc', 'Ready-to-paste code snippets using this constant.')"
          data-cy="const-examples"
        >

          <div class="const-examples__list">
            <div
              v-for="example in displayDoc?.examples"
              :key="example.titleFallback"
              class="const-examples__item"
              :data-cy="`const-example-${example.titleFallback.toLowerCase().replace(/[^a-z0-9]/g, '-')}`"
            >
              <origam-title
                tag="h3"
                class="const-examples__item-title"
              >
                {{ t(example.titleKey, example.titleFallback) }}
              </origam-title>

              <origam-code
                :code="example.code"
                :lang="example.lang"
                copyable
                :line-numbers="true"
                class="const-examples__code"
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
            kind="const"
            :slug="slug"
          />
        </catalog-band>
      </catalog-fiche>

      <origam-container class="home-container">
        <catalog-prev-next
          kind="const"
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
import type { IConstDoc } from '~/interfaces/consts-catalog.interface'

const { t, tn } = useT()
const { localeHref } = useLocaleHref()
const route = useRoute()

const slug = computed(() => route.params.slug as string)

const { data: displayDoc } = await useReferenceDoc<IConstDoc>('const', slug)

/** §5.2-A — ce que c'est, en clair, composé depuis les données de la fiche. */
const definitionSummary = computed(() => (displayDoc.value ? catalogDefinitionSummary('const', displayDoc.value, t, tn) : ''))
const relatedProps = reactive({ kind: 'const' as const, slug })
const { hasRelated: hasRelatedCategories } = useCatalogRelatedCategories(relatedProps)
const sourceUrl = computed(() => githubSourceUrl(displayDoc.value?.sourceFile ?? ''))

const hasValues   = computed(() => (displayDoc.value?.values?.length ?? 0) > 0)
const hasValue    = computed(() => !hasValues.value && !!displayDoc.value?.value)
const hasExamples = computed(() => (displayDoc.value?.examples?.length ?? 0) > 0)
const hasUsedBy   = computed(() => (displayDoc.value?.usedBy?.length ?? 0) > 0)

const usedByEntries = computed(() =>
    (displayDoc.value?.usedBy ?? []).map(ref => ({
        name: ref.name,
        tag: ref.slug ? 'nuxt-link' : 'div',
        to: ref.slug ? localeHref(`/components/${ref.slug}`) : undefined,
        linkable: !!ref.slug
    }))
)

/** §5.3 — tout jusqu'à 12 références, au-delà « 12 sur N » + « Voir les N ». */
const usedBy = useUsedBy(computed(() => usedByEntries.value))

const constName        = computed(() => displayDoc.value?.name ?? slug.value)
const constCategory    = computed(() => displayDoc.value?.category ?? '')
const constDescKey     = computed(() => displayDoc.value?.descriptionKey ?? '')
const constDescFallback = computed(() => displayDoc.value?.descriptionFallback ?? '')


const tocSections = computed(() => {
    const sections: { id: string; label: string }[] = []
    sections.push({ id: 'section-definition', label: t('consts.detail.definition.title', 'Definition') })
    if (hasValues.value)   sections.push({ id: 'section-values',   label: t('consts.detail.values.title', 'Values') })
    if (hasUsedBy.value)   sections.push({ id: 'section-used-by',  label: t('consts.detail.used_by.title', 'Used by') })
    if (hasExamples.value) sections.push({ id: 'section-examples', label: t('consts.detail.examples.title', 'Examples') })
    if (hasRelatedCategories.value) sections.push({ id: 'section-ecosystem', label: t('catalog_fiche.ecosystem_eyebrow', 'Ecosystem') })
    return sections
})

useSeoMeta({
    title: () => t('consts.detail.meta.title', `${constName.value} · origam constants`, { name: constName.value }),
    description: () => t(constDescKey.value, constDescFallback.value),
    ogTitle: () => t('consts.detail.meta.title', `${constName.value} · origam constants`, { name: constName.value }),
    ogDescription: () => t(constDescKey.value, constDescFallback.value),
})
</script>

<style scoped lang="scss">
.const-detail {
    display: flex;
    flex-direction: column;
    min-block-size: 60vh;

}

.const-detail-not-found {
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

.const-hero {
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

.const-definition {
    &__code-wrap {
        overflow-x: auto;
    }

    &__scalar {
        margin-block-start: var(--origam-space---4, 1rem);
        display: flex;
        align-items: center;
        gap: var(--origam-space---3, 0.75rem);
        flex-wrap: wrap;
    }

    &__scalar-label {
        margin: 0;
        font-size: var(--origam-font__size---sm, 0.75rem);
        font-weight: 600;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: var(--origam-color__text---tertiary);
    }

    &__scalar-code {
        display: inline-flex;
    }
}

.const-values {
    &__list {
        display: flex;
        flex-direction: column;
        gap: 0;
    }

    &__item {
        display: grid;
        grid-template-columns: minmax(0, 280px) 1fr;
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

.const-used-by {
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

        &:hover .const-used-by__card {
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
}

.const-examples {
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

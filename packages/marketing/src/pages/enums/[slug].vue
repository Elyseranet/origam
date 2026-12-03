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
          <breakable-text :text="enumName" />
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
            <catalog-import-button
              v-if="displayDoc?.importStatement"
              :statement="displayDoc.importStatement"
              :data-cy="`enum-import-btn-${slug}`"
            />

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
            :facts="definitionFacts"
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
          >
            <template #name="{ label, item }">
              {{ label }}
              <origam-chip
                v-if="item.value"
                size="x-small"
                variant="tonal"
                color="primary"
                :border="0"
                class="enum-values__value"
                :data-cy="`enum-value-literal-${label}`"
              >
                = {{ item.value }}
              </origam-chip>
            </template>

            <!-- La valeur est déjà dans la puce du nom : pas de seconde ligne « Défaut ». -->
            <template #value>
              <span />
            </template>
          </row-list>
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

          <catalog-used-by
            :entries="usedByEntries"
            prefix="enum"
          />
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
import { useLocaleHref } from '~/composables/useLocaleHref'
import { catalogDefinitionFacts } from '~/utils/catalog-definition.util'
import { useCatalogRelatedCategories } from '~/composables/useCatalogRelatedCategories'
import { githubSourceUrl } from '~/utils/github-source.util'
import type { IEnumDoc } from '~/interfaces/enums-catalog.interface'

const { t, tn } = useT()
const { localeHref } = useLocaleHref()
const route = useRoute()

const slug = computed(() => route.params.slug as string)

const { data: displayDoc } = await useReferenceDoc<IEnumDoc>('enum', slug)

/** §5.2-A — la phrase écrite de la fiche (jamais assemblée depuis des compteurs) + ses faits étiquetés. */
const definitionSummary = computed(() => (displayDoc.value?.descriptionFallback ? t(displayDoc.value.descriptionKey, displayDoc.value.descriptionFallback) : ''))
const definitionFacts = computed(() => (displayDoc.value ? catalogDefinitionFacts('enum', displayDoc.value, t, tn) : []))

/** §5.3 — une ligne par référence ; au-delà de 12, « 12 des N » + « Voir les N » (CatalogUsedBy). */
const usedByEntries = computed(() =>
    (displayDoc.value?.usedBy ?? []).map(ref => ({
        key: ref.slug,
        name: ref.name,
        to: localeHref(`/components/${ref.slug}`),
        context: t('catalog_fiche.used_by_prop', 'prop'),
        contextCode: ref.propName,
    }))
)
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
        flex-direction: column;
        align-items: flex-start;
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
    /* Les lignes reposent sur une carte (maquette §5.4) : la puce lavande s'y détache. */
    :deep(.prop-list) {
        background: var(--origam-color__surface---raised);
    }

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
</style>

<template>
  <article
    class="interface-detail home"
    :data-cy="`page-interface-${slug}`"
  >
    <div
      v-if="!displayDoc"
      class="interface-detail-not-found"
      data-cy="interface-not-found"
    >
      <origam-container class="interface-detail-not-found__inner">
        <origam-avatar
          icon="mdi-help-circle-outline"
          color="warning"
          size="64"
          aria-hidden="true"
        />

        <origam-title
          tag="h1"
          class="interface-detail-not-found__title"
        >
          {{ t('interfaces.detail.not_found.title', 'Interface not found') }}
        </origam-title>

        <p class="interface-detail-not-found__desc">
          {{ t('interfaces.detail.not_found.desc', 'No interface matches the slug') }}
          <origam-code
            :code="slug"
            lang="plaintext"
            compact
            class="interface-detail-not-found__slug-code"
          />
        </p>

        <origam-btn
          href="/interfaces"
          prepend-icon="mdi-arrow-left"
          variant="tonal"
          color="primary"
          data-cy="interface-not-found-back"
        >
          {{ t('interfaces.detail.not_found.back', 'Back to catalogue') }}
        </origam-btn>
      </origam-container>
    </div>

    <template v-else>
      <enso-page-header
        category="catalog"
        title-id="interface-title"
      >
        <template #breadcrumb>
          <catalog-breadcrumb
            kind="interface"
            :name="interfaceName"
          />
        </template>

        <template #eyebrow>
          {{ t('nav.interfaces', 'Interfaces') }}
        </template>

        <template #title>
          {{ interfaceName }}
        </template>

        <template
          v-if="interfaceDescKey || interfaceDescFb"
          #intro
        >
          {{ t(interfaceDescKey, interfaceDescFb) }}
        </template>

        <template #default>
          <div class="interface-hero__chips">
            <origam-chip
              color="primary"
              size="small"
              variant="outlined"
              class="interface-hero__kind-chip"
            >
              {{ t('interfaces.kind.interface', 'interface') }}
            </origam-chip>

            <origam-chip
              v-if="interfaceCategory"
              size="small"
              variant="tonal"
              class="interface-hero__category-chip"
            >
              {{ interfaceCategory }}
            </origam-chip>
          </div>

          <div class="interface-hero__bottom">
            <nav
              v-if="displayDoc?.sourceFile"
              class="interface-hero__actions"
              :aria-label="t('interfaces.detail.external_links_label', 'External resources')"
            >
              <origam-btn
                :href="sourceUrl"
                target="_blank"
                rel="noopener noreferrer"
                variant="text"
                size="small"
                prepend-icon="mdi-github"
                data-cy="interface-source-link"
              >
                {{ t('interfaces.detail.hero.source_label', 'Source') }}
              </origam-btn>
            </nav>

            <catalog-import-button
              v-if="displayDoc?.importStatement"
              :statement="displayDoc.importStatement"
              :data-cy="`interface-import-btn-${slug}`"
            />
          </div>
        </template>
      </enso-page-header>

      <catalog-fiche
        :sections="tocSections"
        category="interface"
      >
        <catalog-band
          id="section-definition"
          class="interface-definition"
          :eyebrow="t('catalog_fiche.definition_eyebrow', 'What it is')"
          :title="t('interfaces.detail.definition.title', 'Definition')"
          :lead="t('catalog_fiche.definition_lead', 'What this is and where it is used. The TypeScript declaration stays one click away.')"
          data-cy="interface-definition"
        >

          <catalog-definition
            v-if="displayDoc?.definition"
            :summary="definitionSummary"
            :code="displayDoc.definition"
            data-cy="interface-definition-code"
          />
        </catalog-band>

        <catalog-band
          v-if="hasExtends"
          id="section-extends"
          class="interface-extends"
          :eyebrow="t('interfaces.detail.extends.eyebrow', 'Inheritance')"
          :title="t('interfaces.detail.extends.title', 'Extends')"
          :lead="t('interfaces.detail.extends.desc', 'Parent interfaces this one inherits from. Their properties are available on every consumer of this interface.')"
          data-cy="interface-extends"
        >

          <ul
            class="interface-extends__list"
            data-cy="interface-extends-list"
          >
            <li
              v-for="parent in extendsLinks"
              :key="parent.slug"
              class="interface-extends__item"
            >
              <nuxt-link
                :to="localeHref(`/interfaces/${parent.slug}`)"
                class="interface-extends__link"
                :data-cy="`interface-extends-${parent.slug}`"
              >
                <origam-chip
                  color="primary"
                  size="small"
                  variant="tonal"
                  prepend-icon="mdi-arrow-up-thin"
                  class="interface-extends__chip"
                >
                  {{ parent.name }}
                </origam-chip>
              </nuxt-link>
            </li>
          </ul>
        </catalog-band>

        <catalog-band
          v-if="hasProps"
          id="section-props"
          class="interface-props"
          :eyebrow="t('interfaces.detail.props.eyebrow', 'API')"
          :title="t('interfaces.detail.props.title', 'Properties')"
          :lead="t('interfaces.detail.props.desc', 'Every property declared by this interface, with its type, optionality and default.')"
          data-cy="interface-props"
        >

          <row-list
            :items="displayDoc?.props ?? []"
            row-prefix="interface-prop"
            data-cy="interface-props-table"
          />
        </catalog-band>

        <catalog-band
          v-if="hasUsedBy"
          id="section-used-by"
          class="interface-used-by"
          :eyebrow="t('interfaces.detail.used_by.eyebrow', 'Ecosystem')"
          :title="t('interfaces.detail.used_by.title', 'Used by')"
          :lead="t('interfaces.detail.used_by.desc', 'Components and composables that extend or consume this interface.')"
          data-cy="interface-used-by"
        >

          <p
            class="catalog-used-by__count"
            aria-live="polite"
            data-cy="interface-used-by-count"
          >
            {{ usedBy.countLabel.value }}
          </p>

          <origam-grid
            tag="ul"
            columns="repeat(auto-fill, minmax(200px, 1fr))"
            gap="1rem"
            class="interface-used-by__grid"
            data-cy="interface-used-by-grid"
          >
            <origam-grid-item
              v-for="ref in usedBy.shown.value"
              :key="`${ref.kind}-${ref.slug}`"
              tag="li"
              class="interface-used-by__item"
            >
              <nuxt-link
                :to="localeHref(ref.kind === 'composable' ? `/composables/${ref.slug}` : `/components/${ref.slug}`)"
                class="interface-used-by__link"
                :aria-label="`${ref.name} — ${ref.kind}`"
                :data-cy="`interface-used-by-card-${ref.slug}`"
              >
                <origam-card class="interface-used-by__card">
                  <template #default>
                    <div class="interface-used-by__card-inner">
                      <div class="interface-used-by__card-head">
                        <origam-title
                          tag="h3"
                          class="interface-used-by__card-name"
                        >
                          {{ ref.name }}
                        </origam-title>

                        <origam-icon
                          icon="mdi-arrow-right"
                          size="16"
                          class="interface-used-by__card-arrow"
                          aria-hidden="true"
                        />
                      </div>

                      <p class="interface-used-by__card-kind">
                        <origam-chip
                          size="x-small"
                          variant="tonal"
                          :color="ref.kind === 'composable' ? 'secondary' : 'primary'"
                          pill
                        >
                          {{ ref.kind === 'composable' ? t('interfaces.kind.composable', 'composable') : t('interfaces.kind.component', 'component') }}
                        </origam-chip>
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
            data-cy="interface-used-by-toggle"
            @click="usedBy.toggle"
          >
            {{ usedBy.toggleLabel.value }}
          </origam-btn>
        </catalog-band>

        <catalog-band
          v-if="hasExamples"
          id="section-examples"
          class="interface-examples"
          :eyebrow="t('interfaces.detail.examples.eyebrow', 'Usage')"
          :title="t('interfaces.detail.examples.title', 'Examples')"
          :lead="t('interfaces.detail.examples.desc', 'Ready-to-paste code snippets using this interface.')"
          data-cy="interface-examples"
        >

          <div class="interface-examples__list">
            <div
              v-for="example in displayDoc?.examples"
              :key="example.titleFallback"
              class="interface-examples__item"
              :data-cy="`interface-example-${example.titleFallback.toLowerCase().replace(/[^a-z0-9]/g, '-')}`"
            >
              <origam-title
                tag="h3"
                class="interface-examples__item-title"
              >
                {{ t(example.titleKey, example.titleFallback) }}
              </origam-title>

              <origam-code
                :code="example.code"
                :lang="example.lang"
                copyable
                :line-numbers="true"
                class="interface-examples__code"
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
            kind="interface"
            :slug="slug"
          />
        </catalog-band>
      </catalog-fiche>

      <origam-container class="home-container">
        <catalog-prev-next
          kind="interface"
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
import type { IInterfaceDoc } from '~/interfaces/interfaces-catalog.interface'

const { t, tn } = useT()
const { localeHref } = useLocaleHref()
const route = useRoute()

const slug = computed(() => route.params.slug as string)

const { data: displayDoc } = await useReferenceDoc<IInterfaceDoc>('interface', slug)

/** §5.2-A — ce que c'est, en clair, composé depuis les données de la fiche. */
const definitionSummary = computed(() => (displayDoc.value ? catalogDefinitionSummary('interface', displayDoc.value, t, tn) : ''))

/** §5.3 — tout jusqu'à 12 références, au-delà « 12 sur N » + « Voir les N ». */
const usedBy = useUsedBy(computed(() => displayDoc.value?.usedBy))
const relatedProps = reactive({ kind: 'interface' as const, slug })
const { hasRelated: hasRelatedCategories } = useCatalogRelatedCategories(relatedProps)
const sourceUrl = computed(() => githubSourceUrl(displayDoc.value?.sourceFile ?? ''))

const hasProps    = computed(() => (displayDoc.value?.props?.length ?? 0) > 0)
const hasExtends  = computed(() => (displayDoc.value?.extends?.length ?? 0) > 0)
const hasExamples = computed(() => (displayDoc.value?.examples?.length ?? 0) > 0)
const hasUsedBy   = computed(() => (displayDoc.value?.usedBy?.length ?? 0) > 0)

const interfaceName     = computed(() => displayDoc.value?.name ?? slug.value)
const interfaceCategory = computed(() => displayDoc.value?.category ?? '')
const interfaceDescKey  = computed(() => displayDoc.value?.descriptionKey ?? '')
const interfaceDescFb   = computed(() => displayDoc.value?.descriptionFallback ?? '')

const interfaceNameToSlug = (name: string): string =>
    name
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
        .toLowerCase()

const extendsLinks = computed(() =>
    (displayDoc.value?.extends ?? []).map(name => ({
        name,
        slug: interfaceNameToSlug(name)
    }))
)

const tocSections = computed(() => {
    const sections: { id: string; label: string }[] = []
    sections.push({ id: 'section-definition', label: t('interfaces.detail.definition.title', 'Definition') })
    if (hasExtends.value)  sections.push({ id: 'section-extends',  label: t('interfaces.detail.extends.title', 'Extends') })
    if (hasProps.value)    sections.push({ id: 'section-props',    label: t('interfaces.detail.props.title', 'Properties') })
    if (hasUsedBy.value)   sections.push({ id: 'section-used-by',  label: t('interfaces.detail.used_by.title', 'Used by') })
    if (hasExamples.value) sections.push({ id: 'section-examples', label: t('interfaces.detail.examples.title', 'Examples') })
    if (hasRelatedCategories.value) sections.push({ id: 'section-ecosystem', label: t('catalog_fiche.ecosystem_eyebrow', 'Ecosystem') })
    return sections
})

useSeoMeta({
    title: () => t('interfaces.detail.meta.title', `${interfaceName.value} · origam API interfaces`, { name: interfaceName.value }),
    description: () => t(interfaceDescKey.value, interfaceDescFb.value),
    ogTitle: () => t('interfaces.detail.meta.title', `${interfaceName.value} · origam API interfaces`, { name: interfaceName.value }),
    ogDescription: () => t(interfaceDescKey.value, interfaceDescFb.value),
})
</script>

<style scoped lang="scss">
.interface-detail {
    display: flex;
    flex-direction: column;
    min-block-size: 60vh;

}

.interface-detail-not-found {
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

.interface-hero {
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

.interface-definition {
    &__code-wrap {
        overflow-x: auto;
    }
}

.interface-extends {
    &__list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-wrap: wrap;
        gap: var(--origam-space---2, 0.5rem);
    }

    &__item {
        list-style: none;
    }

    &__link {
        text-decoration: none;
        color: inherit;
        border-radius: var(--origam-radius---md, 8px);

        &:focus-visible {
            outline: 2px solid var(--origam-color__action--primary---bg);
            outline-offset: 2px;
        }
    }

    &__chip {
        font-family: var(--origam-font__family---mono, monospace);
    }
}

.interface-props {
    &__table-wrap {
        overflow-x: auto;
    }

    &__table {
        inline-size: 100%;
        border-collapse: collapse;
        font-size: var(--origam-font__size---md, 0.875rem);

        thead th {
            text-align: start;
            padding: var(--origam-space---2, 0.5rem) var(--origam-space---3, 0.75rem);
            font-size: var(--origam-font__size---sm, 0.75rem);
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: var(--origam-color__text---tertiary);
            border-block-end: 1px solid var(--origam-color__border---default);
            white-space: nowrap;
        }

        tbody td {
            padding: var(--origam-space---3, 0.75rem);
            border-block-end: 1px solid var(--origam-color__border---subtle);
            vertical-align: top;
            color: var(--origam-color__text---secondary);
            line-height: 1.55;
        }
    }

    &__code {
        font-family: var(--origam-font__family---mono, monospace);
        font-size: var(--origam-font__size---md, 0.875rem);
        color: var(--origam-color__action--primary---fgSubtle);
        background: var(--origam-color__action--primary---bgSubtle);
        padding: 0.1em 0.4em;
        border-radius: var(--origam-radius---sm, 4px);
        white-space: nowrap;
    }

    &__cell-name &__code {
        font-weight: 600;
        color: var(--origam-color__text---primary);
    }

    &__cell-optional {
        white-space: nowrap;
    }

    &__dash {
        color: var(--origam-color__text---tertiary);
    }
}

.interface-used-by {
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

        &:hover .interface-used-by__card {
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

    &__card-kind {
        margin: 0;
    }
}

.interface-examples {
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

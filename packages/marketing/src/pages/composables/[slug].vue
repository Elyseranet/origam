<template>
  <article
    class="composable-detail home"
    :data-cy="`page-composable-${slug}`"
  >
    <div
      v-if="!displayDoc"
      class="composable-detail-not-found"
      data-cy="composable-not-found"
    >
      <origam-container class="composable-detail-not-found__inner">
        <origam-avatar
          icon="mdi-help-circle-outline"
          color="warning"
          size="64"
          aria-hidden="true"
        />

        <origam-title
          tag="h1"
          class="composable-detail-not-found__title"
        >
          {{ t('composables.detail.not_found.title', 'Composable not found') }}
        </origam-title>

        <div class="composable-detail-not-found__desc">
          {{ t('composables.detail.not_found.desc', 'No composable matches the slug') }}
          <origam-code
            :code="slug"
            lang="plaintext"
            compact
            class="composable-detail-not-found__slug-code"
          />
        </div>

        <origam-btn
          href="/composables"
          prepend-icon="mdi-arrow-left"
          color="primary"
          data-cy="composable-not-found-back"
        >
          {{ t('composables.detail.not_found.back', 'Back to catalogue') }}
        </origam-btn>
      </origam-container>
    </div>

    <template v-else>
      <enso-page-header
        category="catalog"
        title-id="composable-title"
      >
        <template #breadcrumb>
          <catalog-breadcrumb
            kind="composable"
            :name="composableName"
          />
        </template>

        <template #eyebrow>
          {{ t('nav.composables', 'Composables') }}
        </template>

        <template #title>
          <breakable-text :text="composableName" />
        </template>

        <template
          v-if="composableDescFb"
          #intro
        >
          <inline-code-text :text="composableDescFb" />
        </template>

        <template #default>
          <catalog-fiche-meta
            kind="composable"
            :slug="slug"
            :tags="heroTags"
            :source-url="sourceUrl"
            :source-label="t('composables.detail.hero.source_label', 'Source')"
            :links-label="t('composables.detail.external_links_label', 'External resources')"
            :import-statement="displayDoc?.importStatement"
          />
        </template>
      </enso-page-header>

      <catalog-fiche
        :sections="tocSections"
        category="composable"
      >
        <catalog-band
          v-if="hasOverview"
          id="section-overview"
          class="composable-signature"
          :eyebrow="t('composables.detail.signature.eyebrow', 'API')"
          :title="t('catalog_fiche.overview_title', 'Good to know')"
          :lead="t('catalog_fiche.overview_lead', 'What the parameters and the return value do not say on their own.')"
          data-cy="composable-overview"
        >
          <details
            v-if="!hasParams && !hasReturns && displayDoc?.signature"
            class="composable-signature__fallback"
            data-cy="composable-signature-code"
          >
            <summary>{{ t('catalog_fiche.signature_toggle', 'See the TypeScript signature') }}</summary>
            <origam-code
              :code="displayDoc.signature"
              lang="ts"
              copyable
              class="composable-signature__code"
            />
          </details>

          <div
            v-if="hasNote"
            class="composable-note"
            role="note"
            data-cy="composable-note"
          >
            <origam-icon
              icon="mdi-information-outline"
              size="16"
              class="composable-note__icon"
              aria-hidden="true"
            />
            <p class="composable-note__text">
              {{ displayDoc?.noteFallback }}
            </p>
          </div>

          <div
            v-if="hasConsumed"
            class="composable-consumed"
            data-cy="composable-consumed-interfaces"
          >
            <p class="composable-consumed__label">
              {{ t('composables.detail.consumed_label', 'Consumed interfaces') }}
            </p>
            <div class="composable-consumed__chips">
              <origam-chip
                v-for="iface in displayDoc?.consumedInterfaces"
                :key="iface"
                size="small"
                color="primary"
                class="composable-consumed__chip"
              >
                {{ iface }}
              </origam-chip>
            </div>
          </div>
        </catalog-band>

        <catalog-band
          v-if="hasParams"
          id="section-params"
          class="composable-params"
          :eyebrow="t('composables.detail.params.eyebrow', 'API')"
          :title="t('composables.detail.params.title', 'Parameters')"
          :lead="t('composables.detail.params.desc', 'Input parameters accepted by this composable.')"
          data-cy="composable-params"
        >

          <row-list
            :items="displayDoc?.params ?? []"
            row-prefix="param-row"
            data-cy="composable-params-table"
          />
        </catalog-band>

        <catalog-band
          v-if="hasReturns"
          id="section-returns"
          class="composable-returns"
          :eyebrow="t('composables.detail.returns.eyebrow', 'API')"
          :title="t('composables.detail.returns.title', 'Return values')"
          :lead="t('composables.detail.returns.desc', 'Properties and methods exposed by the composable return object.')"
          data-cy="composable-returns"
        >

          <row-list
            :items="displayDoc?.returns ?? []"
            row-prefix="return-row"
            data-cy="composable-returns-table"
          >
            <template #item="{ item }">
              <dt class="prop-list__dt">
                <div class="prop-list__name-btn">
                  <span class="prop-list__name-mono">{{ item.label }}</span>
                  <copy-button
                    :value="item.label"
                    :label="item.label"
                    class="prop-list__copy-icon"
                  />
                </div>

                <origam-code
                  :code="typeof item.type === 'string' ? item.type : (item.type?.label ?? '')"
                  lang="ts"
                  compact
                  :copyable="false"
                  class="prop-list__return-type-code"
                />
              </dt>
              <dd class="prop-list__dd">
                <inline-code-text :text="(item.descriptionKey ? t(item.descriptionKey, item.descriptionFallback) : item.descriptionFallback) ?? ''" />
              </dd>
            </template>
          </row-list>
        </catalog-band>

        <catalog-band
          v-if="hasExamples"
          id="section-examples"
          class="composable-examples"
          :eyebrow="t('composables.detail.examples.eyebrow', 'Usage')"
          :title="t('composables.detail.examples.title', 'Examples')"
          :lead="t('composables.detail.examples.desc', 'Ready-to-paste usage snippets.')"
          data-cy="composable-examples"
        >

          <div class="composable-examples__list">
            <div
              v-for="example in displayDoc?.examples"
              :key="example.titleFallback"
              class="composable-examples__item"
              :data-cy="`composable-example-${example.titleFallback.toLowerCase().replace(/[^a-z0-9]/g, '-')}`"
            >
              <origam-title
                tag="h3"
                class="composable-examples__item-title"
              >
                {{ example.titleFallback }}
              </origam-title>

              <origam-code
                :code="example.code"
                :lang="example.lang"
                copyable
                line-numbers
                class="composable-examples__code"
              />
            </div>
          </div>
        </catalog-band>

        <catalog-band
          v-if="hasSymbols"
          id="section-symbols"
          class="composable-symbols"
          :eyebrow="t('composables.detail.symbols.eyebrow', 'Same file')"
          :title="t('composables.detail.symbols.title', 'Other exports of this file')"
          :lead="t('composables.detail.symbols.desc', 'The twins and helpers exported next to this composable, each with its signature, its examples and the code that calls it.')"
          data-cy="composable-symbols"
        >
          <composable-symbol
            v-for="symbol in displayDoc?.symbols"
            :key="symbol.name"
            :symbol="symbol"
          />
        </catalog-band>

        <catalog-band
          v-if="hasUsedBy"
          id="section-used-by"
          class="composable-used-by"
          :eyebrow="t('composables.detail.used_by.eyebrow', 'Ecosystem')"
          :title="t('composables.detail.used_by.title', 'Used by')"
          :lead="t('composables.detail.used_by.desc', 'The components and composables of the design system that call this composable, read from the source code.')"
          data-cy="composable-used-by"
        >
          <catalog-used-by
            :entries="usedByEntries"
            prefix="composable"
          />
        </catalog-band>

        <catalog-band
          v-if="hasRelated"
          id="section-related"
          class="composable-related"
          :eyebrow="t('composables.detail.related.eyebrow', 'Ecosystem')"
          :title="t('composables.detail.related.title', 'Related composables')"
          :lead="t('composables.detail.related.desc', 'Other composables that pair naturally with this one.')"
          data-cy="composable-related"
        >

          <origam-grid
            tag="ul"
            columns="repeat(auto-fill, minmax(200px, 1fr))"
            gap="1rem"
            class="composable-related__grid"
            data-cy="composable-related-grid"
          >
            <origam-grid-item
              v-for="relSlug in displayDoc?.related"
              :key="relSlug"
              tag="li"
              class="composable-related__item"
            >
              <nuxt-link
                :to="localeHref(`/composables/${relSlug}`)"
                class="composable-related__link"
                :data-cy="`composable-related-card-${relSlug}`"
              >
                <origam-card class="composable-related__card">
                  <template #default>
                    <div class="composable-related__card-inner">
                      <div class="composable-related__card-head">
                        <origam-title
                          tag="h3"
                          class="composable-related__card-name"
                        >
                          {{ composablesCatalog.find(e => e.slug === relSlug)?.name ?? relSlug }}
                        </origam-title>

                        <origam-icon
                          icon="mdi-arrow-right"
                          size="16"
                          class="composable-related__card-arrow"
                          aria-hidden="true"
                        />
                      </div>

                      <p class="composable-related__card-desc">
                        <inline-code-text :text="composablesCatalog.find(e => e.slug === relSlug)?.descriptionFallback ?? ''" />
                      </p>
                    </div>
                  </template>
                </origam-card>
              </nuxt-link>
            </origam-grid-item>
          </origam-grid>
        </catalog-band>
        <catalog-band
          v-if="hasRelatedCategories"
          id="section-ecosystem"
          :eyebrow="t('catalog_fiche.ecosystem_eyebrow', 'Ecosystem')"
          :title="t('catalog_fiche.ecosystem_title', 'The same subject in the other categories')"
          data-cy="catalog-ecosystem"
        >
          <catalog-related-categories
            kind="composable"
            :slug="slug"
          />
        </catalog-band>
      </catalog-fiche>

      <origam-container class="home-container">
        <catalog-prev-next
          kind="composable"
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
  import type { ICatalogFicheTag } from '~/interfaces/catalog-fiche-meta.interface'
  import { useLocaleHref } from '~/composables/useLocaleHref'
  import { useReferenceDoc, useReferenceCatalog } from '~/composables/useApiReference'
  import { useCatalogRelatedCategories } from '~/composables/useCatalogRelatedCategories'
  import { stripInlineCode } from '~/utils/inline-code.util'
  import { githubSourceUrl } from '~/utils/github-source.util'
  import type { IComposableDoc, IComposableEntry } from '~/interfaces/composables-catalog.interface'

  const { t } = useT()
  const { localeHref } = useLocaleHref()
  const route = useRoute()

  const slug = computed(() => route.params.slug as string)

  const { data: displayDoc } = await useReferenceDoc<IComposableDoc>('composable', slug)
  const relatedProps = reactive({ kind: 'composable' as const, slug })
  const { hasRelated: hasRelatedCategories } = useCatalogRelatedCategories(relatedProps)

  const catalogEntry = computed(() => displayDoc.value)

  const { data: composablesCatalogData } = await useReferenceCatalog<IComposableEntry>('composable')
  const composablesCatalog = computed<IComposableEntry[]>(() => composablesCatalogData.value ?? [])

  const hasParams = computed(() => (displayDoc.value?.params?.length ?? 0) > 0)
  const hasReturns = computed(() => (displayDoc.value?.returns?.length ?? 0) > 0)
  const hasExamples = computed(() => (displayDoc.value?.examples?.length ?? 0) > 0)
  const hasRelated = computed(() => (displayDoc.value?.related?.length ?? 0) > 0)
  const hasSymbols = computed(() => (displayDoc.value?.symbols?.length ?? 0) > 0)
  const hasUsedBy = computed(() => (displayDoc.value?.usedBy?.length ?? 0) > 0)
  /** One line per consumer found in the code; past 12, « 12 of N » + « Show all N » (CatalogUsedBy). */
  const usedByEntries = computed(() => (displayDoc.value?.usedBy ?? []).map(ref => ({
    key: `${ref.kind}-${ref.slug}`,
    name: ref.name,
    to: localeHref(ref.kind === 'composable' ? `/composables/${ref.slug}` : `/components/${ref.slug}`),
    context: ref.kind === 'composable' ? t('composables.detail.used_by.kind_composable', 'composable') : t('composables.detail.used_by.kind_component', 'component'),
  })))
  const hasConsumed = computed(() => (displayDoc.value?.consumedInterfaces?.length ?? 0) > 0)
  /** §5.2-B — plus de bande Signature (doublon de Paramètres + Valeur de retour) : seule l'info en plus reste, et la signature repliée quand rien d'autre ne documente l'API. */
  const hasOverview = computed(() => hasNote.value || hasConsumed.value || (!hasParams.value && !hasReturns.value && !!displayDoc.value?.signature))
  const hasNote = computed(() => !!displayDoc.value?.noteFallback)

  const composableName = computed(() => displayDoc.value?.name ?? catalogEntry.value?.name ?? slug.value)
  const composableDomain = computed(() => displayDoc.value?.domain ?? catalogEntry.value?.domain ?? '')

/*********************************************************
 * En-tête
 *
 * @description
 * Les tags (catégorie, genre, statut) et le lien Source que `CatalogFicheMeta`
 * pose sous l'introduction (#1700). Un tag sans libellé n'est pas rendu.
 ********************************************************/
const heroTags = computed<ICatalogFicheTag[]>(() => [
    { key: 'category', label: composableDomain.value },
    { key: 'status', label: t('composables.detail.hero.stable_label', 'stable'), isStatus: true }
].filter(tag => tag.label))
  /* Chemin réel, tel qu'extrait du DS : le recomposer depuis le nom donnait `coloreffect.composable.ts` (#1633). Pas de chemin connu, pas de lien. */
  const sourceUrl = computed(() => displayDoc.value?.sourceFile ? githubSourceUrl(displayDoc.value.sourceFile) : undefined)
  const composableDescFb = computed(() => displayDoc.value?.descriptionFallback ?? catalogEntry.value?.descriptionFallback ?? '')



  /* ── ToC ──────────────────────────────────────────────────────────── */
  const tocSections = computed(() => {
    const sections: { id: string; label: string }[] = []
    if (hasOverview.value) sections.push({ id: 'section-overview', label: t('catalog_fiche.overview_title', 'Good to know') })
    if (hasParams.value) sections.push({
      id: 'section-params',
      label: t('composables.detail.params.title', 'Parameters')
    })
    if (hasReturns.value) sections.push({
      id: 'section-returns',
      label: t('composables.detail.returns.title', 'Return values')
    })
    if (hasExamples.value) sections.push({
      id: 'section-examples',
      label: t('composables.detail.examples.title', 'Examples')
    })
    if (hasSymbols.value) {
      sections.push({ id: 'section-symbols', label: t('composables.detail.symbols.title', 'Other exports of this file') })
      for (const symbol of displayDoc.value?.symbols ?? []) sections.push({ id: `symbol-${symbol.name}`, label: symbol.name })
    }
    if (hasUsedBy.value) sections.push({
      id: 'section-used-by',
      label: t('composables.detail.used_by.title', 'Used by')
    })
    if (hasRelated.value) sections.push({
      id: 'section-related',
      label: t('composables.detail.related.title', 'Related composables')
    })
    if (hasRelatedCategories.value) sections.push({ id: 'section-ecosystem', label: t('catalog_fiche.ecosystem_eyebrow', 'Ecosystem') })
    return sections
  })

  /* ── SEO ──────────────────────────────────────────────────────────── */
  useSeoMeta({
    title: () => t('composables.detail.meta.title', `${ composableName.value } · composables`, { name: composableName.value }),
    description: () => stripInlineCode(composableDescFb.value),
    ogTitle: () => t('composables.detail.meta.title', `${ composableName.value } · composables`, { name: composableName.value }),
    ogDescription: () => stripInlineCode(composableDescFb.value),
  })
</script>

<style scoped lang="scss">
  .composable-detail {
    display: flex;
    flex-direction: column;
    min-block-size: 60vh;

  }

  .composable-detail-not-found {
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

  .composable-signature {
    &__code {
      margin-block-start: var(--origam-space---4, 1rem);
    }
  }

  .composable-note {
    display: flex;
    gap: var(--origam-space---3, 0.75rem);
    padding: var(--origam-space---4, 1rem);
    margin-block-start: var(--origam-space---4, 1rem);
    background: var(--origam-color__action--primary---bgSubtle);
    border-radius: var(--origam-radius---md, 8px);
    border-inline-start: 3px solid var(--origam-color__action--primary---bg);

    &__icon {
      flex-shrink: 0;
      color: var(--origam-color__action--primary---bg);
      margin-block-start: 2px;
    }

    &__text {
      margin: 0;
      font-size: var(--origam-font__size---md, 0.875rem);
      line-height: 1.6;
      color: var(--origam-color__text---primary);
    }
  }

  .composable-consumed {
    display: flex;
    align-items: center;
    gap: var(--origam-space---3, 0.75rem);
    margin-block-start: var(--origam-space---4, 1rem);
    flex-wrap: wrap;

    &__label {
      margin: 0;
      font-size: var(--origam-font__size---sm, 0.75rem);
      font-weight: var(--origam-font__weight---semibold, 600);
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--origam-color__text---tertiary);
    }

    &__chips {
      display: flex;
      flex-wrap: wrap;
      gap: var(--origam-space---2, 0.5rem);
    }
  }

  .composable-no-doc {
    &__inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--origam-space---4, 1rem);
      padding-block: var(--origam-space---12, 3rem);
      text-align: center;
    }

    &__title {
      display: block;
      font-size: var(--origam-font__size---xl, 1.125rem);
      font-weight: var(--origam-font__weight---semibold, 600);
      color: var(--origam-color__text---primary);
      margin: 0;
    }

    &__desc {
      margin: 0;
      color: var(--origam-color__text---secondary);
    }
  }

  .prop-list {
    display: flex;
    flex-direction: column;
    gap: 0;

    &__item {
      padding-block: var(--origam-space---4, 1rem);
      border-block-end: 1px solid var(--origam-color__border---default);

      &:last-child {
        border-block-end: none;
      }
    }

    &__dt {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: var(--origam-space---2, 0.5rem);
      margin-block-end: var(--origam-space---2, 0.5rem);
    }

    &__dd {
      margin: 0;
      font-size: var(--origam-font__size---md, 0.875rem);
      line-height: 1.55;
      color: var(--origam-color__text---secondary);
      padding-inline-start: var(--origam-space---2, 0.5rem);
    }

    &__name-btn {
      --origam-btn---font-size: var(--origam-font__size---lg, 1rem);
      gap: var(--origam-space---1, 0.25rem);

      &:hover .prop-list__copy-icon {
        opacity: 1;
      }
    }

    &__name-mono {
      font-family: var(--origam-font__family---mono, monospace);
      font-size: var(--origam-font__size---md, 0.875rem);
      font-weight: var(--origam-font__weight---semibold, 600);
      color: var(--origam-color__text---primary);
    }

    &__copy-icon {
      opacity: 0.4;
      transition: opacity 100ms;
    }

    &__type-chip--primitive {
      font-family: var(--origam-font__family---mono, monospace);
      font-size: 0.7rem;
    }

    &__required-badge {
      font-size: 0.65rem;
    }

    &__default {
      font-family: var(--origam-font__family---mono, monospace);
      font-size: var(--origam-font__size---sm, 0.75rem);
      color: var(--origam-color__text---tertiary);
    }

    &__return-type-code {
      max-inline-size: 42ch;
    }
  }

  .composable-examples {
    &__list {
      display: flex;
      flex-direction: column;
      gap: var(--origam-space---8, 2rem);
    }

    &__item-title {
      display: block;
      font-size: var(--origam-font__size---lg, 1rem);
      font-weight: var(--origam-font__weight---semibold, 600);
      color: var(--origam-color__text---primary);
      margin: 0 0 var(--origam-space---3, 0.75rem);
    }
  }

  .composable-related {
    &__grid {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    &__item {
      list-style: none;
    }

    &__link {
      display: block;
      text-decoration: none;
      color: inherit;
      border-radius: var(--origam-radius---lg, 12px);
      block-size: 100%;

      &:focus-visible {
        outline: 2px solid var(--origam-color__action--primary---bg);
        outline-offset: 2px;
      }

      &:hover .composable-related__card {
        transform: translateY(-2px);
        box-shadow: var(--origam-shadow---md);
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
      font-size: var(--origam-font__size---md, 0.875rem);
      font-weight: var(--origam-font__weight---semibold, 600);
      font-family: var(--origam-font__family---mono, monospace);
      color: var(--origam-color__text---primary);
      margin: 0;
    }

    &__card-arrow {
      flex-shrink: 0;
      color: var(--origam-color__text---tertiary);
    }

    &__card-desc {
      margin: 0;
      font-size: var(--origam-font__size---sm, 0.75rem);
      line-height: 1.5;
      color: var(--origam-color__text---secondary);
    }
  }

</style>

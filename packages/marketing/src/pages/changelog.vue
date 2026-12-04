<template>
  <article
    class="changelog"
    data-cy="page-changelog"
  >
    <enso-page-header
      category="editorial"
      title-id="changelog-title"
      install
    >
      <template #breadcrumb>
        <origam-breadcrumb
          :items="breadcrumbItems"
          divider="/"
          :border="0"
          data-cy="changelog-breadcrumb"
        />
      </template>

      <template #eyebrow>
        <span data-cy="changelog-hero-badge">{{ t('changelog.hero.badge', 'Changelog') }}</span>
      </template>

      <template #title>
        {{ t('changelog.hero.title_line1', 'Changelog.') }}
        {{ t('changelog.hero.title_line2', 'Every release.') }}
      </template>

      <template #intro>
        {{ t('changelog.hero.subtitle', 'A curated overview of what shipped in each version of origam. Dates are release dates; the full diff lives on GitHub.') }}
      </template>

      <template #default>
        <nav
          class="changelog-hero__actions"
          :aria-label="t('changelog.hero.actions_label', 'Changelog links')"
        >
          <origam-btn
            class="changelog-hero__cta"
            variant="text"
            prepend-icon="mdi-file-document-outline"
            :href="fullChangelogHref"
            target="_blank"
            rel="noopener noreferrer"
            data-cy="changelog-full-link"
          >
            {{ t('changelog.hero.full_changelog', 'Full changelog on GitHub') }}
          </origam-btn>
        </nav>
      </template>
    </enso-page-header>

    <enso-section
      surface="overlay"
      after="header"
      class="changelog-timeline"
      aria-labelledby="changelog-versions-title"
      data-cy="changelog-versions"
    >
      <origam-container class="home-container">
        <header class="changelog-section">
          <p class="home-eyebrow">
            {{ t('changelog.list.eyebrow', 'RELEASE HISTORY') }}
          </p>

          <origam-title
            id="changelog-versions-title"
            tag="h2"
            class="changelog-section__title"
          >
            {{ listTitleLine1 }}
            <span class="changelog-section__title-soft">{{ listTitleLine2 }}</span>
          </origam-title>

          <p class="changelog-section__subtitle">
            {{ t('changelog.list.subtitle', 'Minor versions carry the new features and, before 3.0.0, the documented breaking changes. Patches are counted under each minor.') }}
          </p>
        </header>

        <div
          class="changelog-filters"
          role="group"
          :aria-label="t('changelog.filter.label', 'Filter the changelog')"
          data-cy="changelog-filters"
        >
          <origam-btn
            v-for="option in filterOptions"
            :key="option.value"
            class="changelog-filters__toggle"
            :variant="option.variant"
            :color="option.color"
            :aria-pressed="option.pressed"
            :data-cy="`changelog-filter-${ option.value }`"
            @click="handleFilter(option.value)"
          >
            {{ option.label }}
          </origam-btn>

          <origam-text-field
            v-model="query"
            class="changelog-filters__search"
            type="search"
            clearable
            prepend-inner-icon="mdi-magnify"
            :label="t('changelog.search.label', 'Search a version')"
            data-cy="changelog-search"
          />
        </div>

        <p
          class="changelog-status"
          role="status"
          aria-live="polite"
          data-cy="changelog-status"
        >
          {{ statusLabel }}
        </p>

        <ol
          v-if="hasResults"
          class="changelog-list"
          data-cy="changelog-list"
        >
          <li
            v-for="minor in visibleMinors"
            :key="minor.key"
            class="changelog-minor"
            :class="{ 'changelog-minor--breaking': minor.breaking }"
            :data-cy="`changelog-minor-${ minor.key }`"
            :data-breaking="minor.breaking"
          >
            <div class="changelog-minor__head">
              <origam-title
                tag="h3"
                class="changelog-minor__version"
              >
                {{ minor.key }}
              </origam-title>

              <time
                v-if="minor.head.date"
                class="changelog-minor__date"
                :datetime="minor.head.date"
              >{{ minor.head.date }}</time>

              <origam-chip
                size="small"
                pill
                class="changelog-minor__type"
              >
                {{ typeLabel(minor.head.type) }}
              </origam-chip>

              <origam-chip
                v-if="minor.breaking"
                size="small"
                pill
                class="changelog-minor__breaking"
                data-cy="changelog-breaking-badge"
              >
                {{ t('changelog.badge.breaking', 'Breaking') }}
              </origam-chip>
            </div>

            <origam-card
              flat
              border
              rounded="lg"
              bg-color="var(--changelog-surface)"
              border-color="var(--changelog-border)"
              :hover="restingCard"
              :active="restingCard"
              class="changelog-minor__card"
            >
              <template #default>
                <span
                  v-if="minor.key === firstBreakingKey"
                  class="changelog-minor__sakura enso-art"
                  :style="sakuraVars"
                  aria-hidden="true"
                  data-cy="changelog-sakura"
                />

                <p class="changelog-minor__note">
                  {{ t(minor.note.key, minor.note.fallback) }}
                </p>

                <origam-expansion-panels
                  v-if="hasMore(minor)"
                  flat
                  rounded="lg"
                  :border="0"
                  bg-color="transparent"
                  class="changelog-minor__more"
                  :data-cy="`changelog-more-${ minor.key }`"
                >
                  <origam-expansion-panel class="changelog-minor__panel">
                    <template #title>
                      <span class="changelog-minor__summary">
                        <origam-chip
                          v-if="minor.patches.length > 0"
                          size="small"
                          pill
                        >
                          {{ patchesLabel(minor) }}
                        </origam-chip>
                        <span class="changelog-minor__toggle">{{ t('changelog.more.show', 'Show details') }}</span>
                      </span>
                    </template>

                    <template #default>

                  <section
                    v-if="minor.details.length > 0"
                    class="changelog-minor__block"
                  >
                    <origam-title
                      tag="h4"
                      class="changelog-minor__block-title"
                    >
                      {{ t('changelog.more.highlights_title', 'In this release') }}
                    </origam-title>

                    <ul class="changelog-minor__items">
                      <li
                        v-for="highlight in minor.details"
                        :key="highlight.textKey"
                        class="changelog-minor__item"
                      >
                        <origam-chip
                          size="x-small"
                          pill
                        >
                          {{ highlightTypeLabel(highlight.type) }}
                        </origam-chip>
                        <span>{{ t(highlight.textKey, highlight.textFallback) }}</span>
                      </li>
                    </ul>
                  </section>

                  <section
                    v-if="minor.patches.length > 0"
                    class="changelog-minor__block"
                  >
                    <origam-title
                      tag="h4"
                      class="changelog-minor__block-title"
                    >
                      {{ t('changelog.more.patches_title', 'Patches') }}
                    </origam-title>

                    <ul class="changelog-minor__items">
                      <li
                        v-for="patch in minor.patches"
                        :key="patch.version"
                        class="changelog-minor__item changelog-minor__item--patch"
                      >
                        <span class="changelog-minor__patch-version">{{ patch.version }}</span>
                        <span>{{ patchText(patch) }}</span>
                      </li>
                    </ul>
                  </section>
                    </template>
                  </origam-expansion-panel>
                </origam-expansion-panels>

                <p
                  v-else
                  class="changelog-minor__no-patch"
                >
                  {{ patchesLabel(minor) }}
                </p>
              </template>
            </origam-card>
          </li>
        </ol>

        <div
          v-else
          class="changelog-empty"
          data-cy="changelog-empty"
        >
          <p class="changelog-empty__title">
            {{ t('changelog.empty.title', 'No version matches this search.') }}
          </p>

          <origam-btn
            variant="text"
            prepend-icon="mdi-restore"
            data-cy="changelog-reset"
            @click="handleReset"
          >
            {{ t('changelog.empty.reset', 'Show all versions') }}
          </origam-btn>
        </div>
      </origam-container>
    </enso-section>
  </article>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useT } from '~/composables/useT'
import { CHANGELOG_VERSIONS, EDITORIAL_CHANGELOG_HREF } from '~/consts/changelog.const'
import { CHANGELOG_FILTER } from '~/enums/changelog.enum'
import { ENSO_SAKURA_CORNER } from '~/consts/enso.const'
import { ensoArtVars } from '~/utils/enso.util'
import type { IChangelogMinor, IChangelogVersion } from '~/interfaces/changelog.interface'
import { filterChangelogMinors, groupChangelogByMinor } from '~/utils/changelog-timeline.util'
import { useLocaleHref } from '~/composables/useLocaleHref'

/*********************************************************
 * Global
 ********************************************************/
const { t } = useT()
const { localeHref } = useLocaleHref()
definePageMeta({ ctaSurface: 'overlay', ctaPetals: true })

const breadcrumbItems = computed(() => [
    { title: t('nav.home', 'Home'), to: localeHref('/') },
    { title: t('nav.sections.introduction', 'Introduction') },
    { title: t('nav.changelog', 'Changelog') }
])

useSeoMeta({
    title: () => t('changelog.meta.title', 'Changelog · origam design system'),
    description: () => t('changelog.meta.description', 'Every release of the origam design system, curated and accessible in one place.'),
    ogTitle: () => t('changelog.meta.title', 'Changelog · origam design system'),
    ogDescription: () => t('changelog.meta.description', 'Every release of the origam design system, curated and accessible in one place.')
})

const fullChangelogHref = EDITORIAL_CHANGELOG_HREF

/*********************************************************
 * Timeline
 *
 * @description
 * Les chiffres du titre sortent de la même liste que la frise : ils ne
 * peuvent pas diverger de ce qui est rendu (#1648, décision 7).
 ********************************************************/
const minors = groupChangelogByMinor(CHANGELOG_VERSIONS)

const firstBreakingKey = minors.find(minor => minor.breaking)?.key

const sakuraVars = ensoArtVars(ENSO_SAKURA_CORNER, 120)

/*
 * OrigamCard bascule son état « actif » à chaque clic reçu et assombrit son fond : la carte
 * contient un panneau cliquable, donc ses états hover/actif repeignent le fond de repos.
 */
const restingCard = { bgColor: 'var(--changelog-surface)' }

const listTitleLine1 = computed(() =>
    t('changelog.list.title_line1', `${ minors.length } minor versions,`, { minors: minors.length })
)

const listTitleLine2 = computed(() =>
    t('changelog.list.title_line2', `${ CHANGELOG_VERSIONS.length } versions.`, { versions: CHANGELOG_VERSIONS.length })
)

/*********************************************************
 * Filters
 *
 * @description
 * Deux boutons à bascule (`aria-pressed`) et un champ de recherche : tout est
 * natif au clavier. Le décompte affiché dans la région `role="status"`
 * annonce le résultat à chaque changement.
 ********************************************************/
const filter = ref<CHANGELOG_FILTER>(CHANGELOG_FILTER.ALL)
const query = ref<string>('')

const filterOptions = computed(() => [
    { value: CHANGELOG_FILTER.ALL, label: t('changelog.filter.all', 'All minor versions') },
    { value: CHANGELOG_FILTER.BREAKING, label: t('changelog.filter.breaking', 'Breaking changes') }
].map(option => ({
    ...option,
    pressed: filter.value === option.value,
    variant: filter.value === option.value ? 'flat' : 'outlined',
    color: filter.value === option.value ? 'primary' : undefined
})))

const visibleMinors = computed(() => filterChangelogMinors(minors, filter.value, query.value ?? ''))
const hasResults = computed(() => visibleMinors.value.length > 0)

const statusLabel = computed(() =>
    t('changelog.status.count', `Minor versions shown: ${ visibleMinors.value.length }`, { count: visibleMinors.value.length })
)

const handleFilter = (value: CHANGELOG_FILTER): void => {
    filter.value = value
}

const handleReset = (): void => {
    filter.value = CHANGELOG_FILTER.ALL
    query.value = ''
}

/*********************************************************
 * Labels
 ********************************************************/
const typeLabel = (type: string): string => t(`changelog.type.${ type }`, type)

const highlightTypeLabel = (type: string): string => t(`changelog.highlight.${ type }`, type)

const patchesLabel = (minor: IChangelogMinor): string => {
    const count = minor.patches.length
    if (count === 0) return t('changelog.patches.none', 'No patch')
    if (count === 1) return t('changelog.patches.one', '1 patch')
    return t('changelog.patches.many', `${ count } patches`, { count })
}

const hasMore = (minor: IChangelogMinor): boolean => minor.patches.length > 0 || minor.details.length > 0

const patchText = (patch: IChangelogVersion): string =>
    patch.highlights.map(h => t(h.textKey, h.textFallback)).join(' · ')

/*********************************************************
 * Expose
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
@use '../assets/scss/editorial';

.changelog {
    @include editorial.editorial-page;
}

.changelog-section {
    @include editorial.editorial-header;

    &__title-soft {
        display: block;
        color: var(--origam-color__text---secondary);
    }
}

.changelog-hero {
    &__actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--origam-space---3, 0.75rem);
    }
}

.changelog-filters {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--origam-space---2, 0.5rem);

    &__search {
        flex: 1 1 15rem;
        max-inline-size: 22rem;
    }
}

.changelog-status {
    margin-block: var(--origam-space---4, 1rem) var(--origam-space---6, 1.5rem);
    font-size: var(--home-fs-small);
    color: var(--origam-color__text---secondary);
}

.changelog-list {
    --changelog-dot: var(--origam-color__pastel--lavande---dot);

    list-style: none;
    margin: 0;
    margin-inline-start: 8px;
    padding: 0;
    border-inline-start: 2px solid var(--origam-color__border---default);
}

.changelog-minor {
    --changelog-surface: var(--origam-color__surface---default);
    --changelog-border: var(--origam-color__border---default);

    position: relative;
    display: grid;
    gap: var(--origam-space---3, 0.75rem);
    padding: 0 0 28px 28px;

    &::before {
        content: '';
        position: absolute;
        inset-inline-start: -9px;
        inset-block-start: 10px;
        inline-size: 16px;
        block-size: 16px;
        border-radius: 50%;
        background: var(--origam-color__surface---default);
        border: 3px solid var(--changelog-dot);
    }

    &--breaking {
        --changelog-dot: var(--origam-color__pastel--sakura---dot);
        --changelog-surface: var(--origam-color__pastel--sakura---bg);
        --changelog-border: var(--origam-color__pastel--sakura---border);

        &::before {
            background: var(--changelog-dot);
        }
    }

    &__head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 8px 14px;
    }

    &__version {
        margin: 0;
        font-size: clamp(1.9rem, 4vw, 2.6rem);
        font-weight: var(--home-fw-title);
        line-height: 1;
        letter-spacing: -0.03em;
        color: var(--origam-color__text---primary);
    }

    &__date {
        font-family: var(--origam-font__family---mono, monospace);
        font-size: var(--home-fs-small);
        color: var(--origam-color__text---secondary);
    }

    &__type {
        --origam-chip---background-color: var(--origam-color__pastel--lavande---bg);
    }

    &__breaking {
        --origam-chip---background-color: var(--origam-color__pastel--sakura---bg);
        --origam-chip---border-color: var(--origam-color__pastel--sakura---border);
    }

    &__sakura {
        @include editorial.editorial-sakura-corner(120px);

        inset: -30px -12px auto auto;
    }

    &__card {
        --origam-card---overflow: visible;

        position: relative;
        display: grid;
        gap: var(--origam-space---3, 0.75rem);
        padding: 16px 18px;
    }

    &__note {
        position: relative;
        margin: 0;
        font-size: 0.9375rem;
        line-height: 1.6;
        color: var(--origam-color__text---primary);
    }

    &__no-patch {
        margin: 0;
        font-size: var(--home-fs-small);
        color: var(--origam-color__text---secondary);
    }

    &__more {
        --origam-expansion-panel---background: transparent;
        --origam-expansion-panel---active-margin-top: 0;
        --origam-expansion-panel__shadow---box-shadow: none;
        --origam-expansion-panel__header---min-height-active: 48px;
    }

    &__summary {
        display: flex;
        align-items: center;
        gap: var(--origam-space---3, 0.75rem);
        min-block-size: 44px;
        cursor: pointer;
        font-size: var(--home-fs-small);
        color: var(--origam-color__text---secondary);
    }

    &__toggle {
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    &__block {
        display: grid;
        gap: var(--origam-space---2, 0.5rem);
        margin-block-start: var(--origam-space---3, 0.75rem);
    }

    &__block-title {
        margin: 0;
        font-size: var(--home-fs-small);
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--origam-color__text---secondary);
    }

    &__items {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: var(--origam-space---2, 0.5rem);
    }

    &__item {
        display: flex;
        align-items: flex-start;
        gap: var(--origam-space---3, 0.75rem);
        font-size: var(--home-fs-small);
        line-height: 1.6;
    }

    &__patch-version {
        flex: none;
        font-family: var(--origam-font__family---mono, monospace);
        color: var(--origam-color__text---secondary);
    }
}

.changelog-empty {
    display: grid;
    justify-items: start;
    gap: var(--origam-space---3, 0.75rem);

    &__title {
        margin: 0;
        font-size: var(--home-fs-lead);
    }
}
</style>

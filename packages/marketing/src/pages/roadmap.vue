<template>
    <article
        class="roadmap"
        data-cy="page-roadmap"
    >
        <enso-page-header
            category="editorial"
            title-id="roadmap-title"
            install
        >
            <template #breadcrumb>
                <origam-breadcrumb
                    :items="breadcrumbItems"
                    divider="/"
                    :border="0"
                    data-cy="roadmap-breadcrumb"
                />
            </template>

            <template #eyebrow>
                <span data-cy="roadmap-hero-badge">{{ heroBadge }}</span>
            </template>

            <template #title>
                {{ t('roadmap.hero.title_line1', 'Roadmap.') }}
                {{ t('roadmap.hero.title_line2', 'Public.') }}
            </template>

            <template #intro>
                {{ t('roadmap.hero.subtitle', 'origam is an early-stage Vue 3 design system. Here is where we stand today, what we have already shipped, and what is on the horizon.') }}
            </template>

            <template #default>
                <nav
                    class="roadmap-hero__actions"
                    :aria-label="t('roadmap.hero.actions_label', 'Explore the roadmap')"
                >
                    <origam-btn
                        class="roadmap-hero__action"
                        variant="text"
                        append-icon="mdi-arrow-down"
                        href="#roadmap-phases-title"
                        data-cy="roadmap-hero-phases-link"
                    >
                        <template #default>
                            {{ t('roadmap.hero.cta_phases', "Jump to what's next") }}
                        </template>
                    </origam-btn>
                </nav>
            </template>
        </enso-page-header>

        <enso-section
            surface="overlay"
            after="header"
            class="roadmap-delivered"
            aria-labelledby="roadmap-delivered-title"
            data-cy="roadmap-delivered"
        >
            <origam-container class="home-container">
                <header class="roadmap-delivered__header roadmap-section">
                    <p class="home-eyebrow">
                        {{ t('roadmap.delivered.eyebrow', 'ALREADY SHIPPED') }}
                    </p>

                    <origam-title
                        id="roadmap-delivered-title"
                        tag="h2"
                        class="roadmap-section__title"
                    >
                        <template #default>
                            {{ t('roadmap.delivered.title_line1', 'A full design system.') }}
                        </template>
                    </origam-title>

                    <p class="roadmap-section__subtitle">
                        {{ t('roadmap.delivered.subtitle', 'Everything already shipped is written down release by release in the changelog.') }}
                    </p>
                </header>

                <ul
                    class="roadmap-stats"
                    data-cy="roadmap-overview"
                    :aria-label="t('roadmap.overview.label', 'What origam already is')"
                >
                    <li
                        v-for="stat in overviewStats"
                        :key="stat.labelKey"
                        class="roadmap-stats__item"
                    >
                        <strong class="roadmap-stats__value">{{ stat.value }}</strong>
                        <span class="roadmap-stats__label">{{ t(stat.labelKey, stat.labelKey) }}</span>
                    </li>
                </ul>

                <origam-btn
                    class="roadmap-delivered__changelog"
                    variant="text"
                    append-icon="mdi-arrow-right"
                    :href="localeHref('/changelog')"
                    data-cy="roadmap-delivered-changelog"
                >
                    <template #default>
                        {{ t('roadmap.delivered.cta_changelog', 'What shipped, version by version') }}
                    </template>
                </origam-btn>
            </origam-container>
        </enso-section>

        <enso-section
            surface="default"
            after="overlay"
            class="roadmap-phases"
            aria-labelledby="roadmap-phases-title"
            data-cy="roadmap-phases"
        >
            <origam-container class="home-container">
                <header class="roadmap-phases__header roadmap-section">
                    <p class="home-eyebrow">
                        {{ t('roadmap.phases.eyebrow', "WHAT'S NEXT") }}
                    </p>

                    <origam-title
                        id="roadmap-phases-title"
                        tag="h2"
                        class="roadmap-section__title"
                    >
                        <template #default>
                            {{ t('roadmap.phases.title', 'Three horizons.') }}
                        </template>
                    </origam-title>

                    <p class="roadmap-section__subtitle">
                        {{ t('roadmap.phases.subtitle', 'Only what is committed, each item with its ticket.') }}
                    </p>
                </header>

                <ol
                    class="roadmap-horizons"
                    data-cy="roadmap-phases-list"
                >
                    <li
                        v-for="phase in phases"
                        :key="phase.id"
                        class="roadmap-horizon"
                        :data-cy="`roadmap-phase-${ phase.id }`"
                    >
                        <p class="roadmap-horizon__eyebrow">
                            {{ t(phase.eyebrowKey, phase.eyebrowKey) }}
                        </p>

                        <origam-title
                            tag="h3"
                            class="roadmap-horizon__title"
                        >
                            <template #default>
                                {{ t(phase.titleKey, phase.titleKey) }}
                            </template>
                        </origam-title>

                        <p class="roadmap-horizon__count">
                            {{ phaseItemsLabels[phase.id] }}
                        </p>

                        <ul class="roadmap-horizon__items">
                            <li
                                v-for="item in phase.items"
                                :key="item.titleKey"
                                class="roadmap-horizon__item"
                                :class="{ 'roadmap-horizon__item--highlight': item.highlight }"
                            >
                                <span
                                    v-if="item.highlight"
                                    class="roadmap-horizon__sakura enso-art"
                                    :style="sakuraVars"
                                    aria-hidden="true"
                                    data-cy="roadmap-sakura"
                                />

                                <strong class="roadmap-horizon__item-title">
                                    {{ t(item.titleKey, item.titleKey) }}
                                </strong>

                                <p class="roadmap-horizon__item-desc">
                                    {{ t(item.descriptionKey, item.descriptionKey) }}
                                </p>
                            </li>
                        </ul>
                    </li>
                </ol>
            </origam-container>
        </enso-section>

        <enso-section
            surface="overlay"
            after="default"
            class="roadmap-catalogue"
            aria-labelledby="roadmap-catalogue-title"
            data-cy="roadmap-catalogue"
        >
            <origam-container class="home-container">
                <header class="roadmap-catalogue__header roadmap-section">
                    <p class="home-eyebrow">
                        {{ t('roadmap.catalogue.eyebrow', 'THE WHOLE CATALOGUE IS SHIPPED') }}
                    </p>

                    <origam-title
                        id="roadmap-catalogue-title"
                        tag="h2"
                        class="roadmap-section__title"
                    >
                        <template #default>
                            {{ catalogueTitleLine1 }}
                            <span class="roadmap-section__title-soft">{{ t('roadmap.catalogue.title_line2', 'already shipped.') }}</span>
                        </template>
                    </origam-title>

                    <p class="roadmap-section__subtitle">
                        {{ t('roadmap.catalogue.subtitle', 'Every component in origam is published on npm and usable today — there is no waiting list. What is left to build is above, in the roadmap phases.') }}
                    </p>
                </header>

                <ul
                    v-if="hasCatalogue"
                    class="roadmap-catalogue__groups"
                    data-cy="roadmap-catalogue-groups"
                >
                    <li
                        v-for="group in catalogueGroups"
                        :key="group.key"
                        class="roadmap-catalogue__group"
                    >
                        <origam-card
                            flat
                            border
                            rounded="lg"
                            :to="componentsHref"
                            bg-color="var(--roadmap-tile-bg)"
                            border-color="var(--roadmap-tile-border)"
                            class="roadmap-catalogue__tile"
                            :class="`roadmap-catalogue__tile--${ group.pastel }`"
                            :data-cy="group.dataCy"
                        >
                            <template #default>
                                <strong class="roadmap-catalogue__name">{{ group.label }}</strong>
                                <span class="roadmap-catalogue__count">{{ tileCountLabel(group.count) }}</span>
                            </template>
                        </origam-card>
                    </li>

                    <li class="roadmap-catalogue__group">
                        <origam-card
                            flat
                            border
                            rounded="lg"
                            :to="componentsHref"
                            class="roadmap-catalogue__tile"
                            data-cy="roadmap-catalogue-browse"
                        >
                            <template #default>
                                <strong class="roadmap-catalogue__name">{{ t('roadmap.catalogue.empty_cta', 'Browse the components') }}</strong>
                                <origam-icon
                                    icon="mdi-arrow-right"
                                    aria-hidden="true"
                                />
                            </template>
                        </origam-card>
                    </li>
                </ul>

                <origam-empty-state
                    v-else
                    preset="offline"
                    align="left"
                    size="sm"
                    class="roadmap-catalogue__empty"
                    :title="t('roadmap.catalogue.empty_title', 'Catalogue unavailable right now')"
                    :description="t('roadmap.catalogue.empty_description', 'The component list could not be loaded. Every component is still published on npm — browse them on the components page.')"
                    data-cy="roadmap-catalogue-empty"
                >
                    <template #actions>
                        <origam-btn
                            variant="text"
                            prepend-icon="mdi-shape-outline"
                            :to="componentsHref"
                            data-cy="roadmap-catalogue-empty-link"
                        >
                            <template #default>
                                {{ t('roadmap.catalogue.empty_cta', 'Browse the components') }}
                            </template>
                        </origam-btn>
                    </template>
                </origam-empty-state>
            </origam-container>
        </enso-section>
    </article>
</template>

<script setup lang="ts">
    import { computed } from 'vue'
    import { useT } from '~/composables/useT'
    import { useVersion } from '~/composables/useVersion'
    import { useReferenceCatalog, useReferenceCategories } from '~/composables/useApiReference'
    import {
        ROADMAP_OVERVIEW_STATS,
        ROADMAP_PHASES,
        ROADMAP_CATALOGUE_FALLBACK_CATEGORY
    } from '~/consts/roadmap.const'
    import { CATALOG_CATEGORY_PASTEL, CATALOG_PASTEL_FALLBACK } from '~/consts/catalog-tile.const'
    import { ENSO_SAKURA_CORNER } from '~/consts/enso.const'
    import { ensoArtVars } from '~/utils/enso.util'
    import { useLocaleHref } from '~/composables/useLocaleHref'
    import { groupComponentsByCategory } from '~/utils/components-catalog.util'
    import type { IComponentEntry } from '~/interfaces/components-catalog.interface'
    import type { IRoadmapCatalogueGroup } from '~/interfaces/roadmap.interface'
    definePageMeta({ ctaSurface: 'overlay', ctaPetals: true })

    /*********************************************************
     * Global
     *
     * @description
     * Translation entry point and the LIVE package version. `useVersion` is the
     * single source of truth (live registry, build-time fallback) — the same one
     * the home hero reads, so a release only requires bumping the package.
     ********************************************************/
    const { t } = useT()
    const { version } = useVersion()
    const { localeHref } = useLocaleHref()
    const localePath = useLocalePath()

    const breadcrumbItems = computed(() => [
        { title: t('nav.home', 'Home'), to: localeHref('/') },
        { title: t('nav.sections.introduction', 'Introduction') },
        { title: t('nav.roadmap', 'Roadmap') }
    ])

    useSeoMeta({
        title: () => t('roadmap.meta.title', 'Roadmap · origam design system'),
        description: () => t('roadmap.meta.description', 'Where origam is today, what has been delivered, and what is coming next.'),
        ogTitle: () => t('roadmap.meta.title', 'Roadmap · origam design system'),
        ogDescription: () => t('roadmap.meta.description', 'Where origam is today, what has been delivered, and what is coming next.')
    })

    const heroBadge = computed(() =>
        t('roadmap.hero.badge', `v${ version.value } — published on npm`, { version: version.value })
    )

    /*********************************************************
     * Page data
     *
     * @description
     * Only the committed horizons are listed here: what is already shipped
     * lives in the changelog, linked from the section above. The item count of
     * each horizon is resolved here, keyed by phase id, so the template reads a
     * plain property.
     ********************************************************/
    const overviewStats = computed(() => ROADMAP_OVERVIEW_STATS)
    const phases = computed(() => ROADMAP_PHASES)

    const phaseItemsLabels = computed<Record<string, string>>(() =>
        Object.fromEntries(
            ROADMAP_PHASES.map(phase => [
                phase.id,
                t('roadmap.phases.items_count', `${ phase.items.length } items`, { count: phase.items.length })
            ])
        )
    )

    const sakuraVars = ensoArtVars(ENSO_SAKURA_CORNER, 110)

    const componentsHref = computed(() => localePath('/components'))

    const tileCountLabel = (count: number): string =>
        t('roadmap.catalogue.tile_count', `${ count } components`, { count })

    /*********************************************************
     * Catalogue index
     *
     * @description
     * Same two endpoints as `pages/components/index.vue`, so there is one source
     * of truth and the Nuxt fetch cache is shared when a visitor walks from one
     * page to the other. Each category becomes one pastel tile with its count;
     * the pastel is the one the catalogue cards already give that category.
     *
     * ⛔ These two awaits are LAST in the script on purpose. A top-level await
     * splits `setup()`, and anything registered after the split runs outside
     * the synchronous window Vue expects for lifecycle registration.
     ********************************************************/
    const { data: catalogueData } = await useReferenceCatalog<IComponentEntry>('component')
    const { data: catalogueCategoriesData } = await useReferenceCategories('component')

    const catalogueEntries = computed<IComponentEntry[]>(() => catalogueData.value ?? [])
    const catalogueCategories = computed<string[]>(() => catalogueCategoriesData.value ?? [])
    const catalogueCount = computed(() => catalogueEntries.value.length)
    const hasCatalogue = computed(() => catalogueCount.value > 0)

    const catalogueGroups = computed<IRoadmapCatalogueGroup[]>(() =>
        groupComponentsByCategory(
            catalogueEntries.value,
            catalogueCategories.value,
            ROADMAP_CATALOGUE_FALLBACK_CATEGORY
        ).map(group => ({
            key: group.category,
            label: group.category === ROADMAP_CATALOGUE_FALLBACK_CATEGORY
                ? t('roadmap.catalogue.category_other', 'Other')
                : group.category,
            count: group.entries.length,
            dataCy: `roadmap-catalogue-category-${ group.category.toLowerCase().replace(/[^a-z0-9]+/g, '-') }`,
            pastel: CATALOG_CATEGORY_PASTEL[group.category] ?? CATALOG_PASTEL_FALLBACK
        }))
    )

    const catalogueTitleLine1 = computed(() =>
        hasCatalogue.value
            ? t('roadmap.catalogue.title_line1', `${ catalogueCount.value } components`, { count: catalogueCount.value })
            : t('roadmap.catalogue.title_line1_unavailable', 'The whole component catalogue')
    )
</script>

<style scoped lang="scss">
    @use '../assets/scss/editorial';

    .roadmap {
        @include editorial.editorial-page;
    }

    .roadmap-section {
        @include editorial.editorial-header;

        &__title {
            scroll-margin-block-start: calc(
                var(--marketing-header-height) + var(--origam-space---6, 1.5rem)
            );
        }

        &__title-soft {
            display: block;
            color: var(--origam-color__text---secondary);
        }
    }

    .roadmap-hero {
        &__actions {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: var(--origam-space---3, 0.75rem);
        }
    }

    .roadmap-stats {
        list-style: none;
        margin: 0 0 var(--origam-space---5, 1.25rem);
        padding: 0;
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        border-block: 1px solid var(--origam-color__border---default);

        &__item {
            display: grid;
            gap: 6px;
            align-content: start;
            padding: 22px 18px;

            & + & {
                border-inline-start: 1px solid var(--origam-color__border---default);
            }
        }

        &__value {
            font-size: clamp(2.25rem, 4.5vw, 3.25rem);
            font-weight: var(--home-fw-title);
            line-height: 1;
            letter-spacing: -0.03em;
        }

        &__label {
            font-size: var(--home-fs-lead);
            font-weight: 600;
            line-height: 1.35;
        }
    }

    .roadmap-horizons {
        --roadmap-line-top: 33px;

        list-style: none;
        margin: 0;
        padding: 26px 0 0;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        position: relative;

        &::before {
            content: '';
            position: absolute;
            inset-inline: 0;
            inset-block-start: var(--roadmap-line-top);
            block-size: 2px;
            background: var(--origam-color__border---default);
        }
    }

    .roadmap-horizon {
        position: relative;
        display: grid;
        gap: 8px;
        align-content: start;
        padding: 28px 24px 0 0;

        &::before {
            content: '';
            position: absolute;
            inset: 0 auto auto 0;
            inline-size: 16px;
            block-size: 16px;
            border-radius: 50%;
            background: var(--origam-color__surface---default);
            border: 3px solid var(--origam-color__pastel--lavande---dot);
        }

        &:first-child::before {
            background: var(--origam-color__pastel--sakura---dot);
            border-color: var(--origam-color__pastel--sakura---dot);
        }

        &__eyebrow {
            margin: 0;
            font-family: var(--origam-font__family---mono, monospace);
            font-size: var(--home-fs-small);
            color: var(--origam-color__text---secondary);
        }

        &__title {
            margin: 0;
            font-size: 1.75rem;
            font-weight: var(--home-fw-title);
            line-height: 1;
            letter-spacing: -0.03em;
        }

        &__count {
            margin: 0;
            font-size: var(--home-fs-small);
            color: var(--origam-color__text---secondary);
        }

        &__items {
            list-style: none;
            margin: 6px 0 0;
            padding: 0;
            display: grid;
            gap: 8px;
        }

        &__sakura {
            @include editorial.editorial-sakura-corner(110px);

            inset: -58px -8px auto auto;
        }

        &__item {
            position: relative;
            display: grid;
            gap: 4px;
            padding: 12px 14px;
            border-radius: 12px;
            border: 1px solid var(--origam-color__border---default);
            background: var(--origam-color__surface---raised);

            &--highlight {
                background: var(--origam-color__pastel--lavande---bg);
                border-color: var(--origam-color__pastel--lavande---border);
            }
        }

        &__item-title,
        &__item-desc {
            position: relative;
        }

        &__item-title {
            font-size: 0.9rem;
            line-height: 1.35;
        }

        &__item-desc {
            margin: 0;
            font-size: var(--home-fs-small);
            line-height: 1.5;
            color: var(--origam-color__text---secondary);
        }
    }

    .roadmap-catalogue {
        &__groups {
            list-style: none;
            margin: 0;
            padding: 0;
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 12px;
        }

        &__tile {
            --roadmap-tile-bg: var(--origam-color__surface---raised);
            --roadmap-tile-border: var(--origam-color__border---default);

            block-size: 100%;
            padding: 16px 18px;
            display: grid;
            gap: 4px;
            align-content: start;

            &--sakura { --roadmap-tile-bg: var(--origam-color__pastel--sakura---bg); --roadmap-tile-border: var(--origam-color__pastel--sakura---border); }
            &--lavande { --roadmap-tile-bg: var(--origam-color__pastel--lavande---bg); --roadmap-tile-border: var(--origam-color__pastel--lavande---border); }
            &--ciel { --roadmap-tile-bg: var(--origam-color__pastel--ciel---bg); --roadmap-tile-border: var(--origam-color__pastel--ciel---border); }
            &--abricot { --roadmap-tile-bg: var(--origam-color__pastel--abricot---bg); --roadmap-tile-border: var(--origam-color__pastel--abricot---border); }
            &--matcha { --roadmap-tile-bg: var(--origam-color__pastel--matcha---bg); --roadmap-tile-border: var(--origam-color__pastel--matcha---border); }
        }

        &__name,
        &__count {
            display: block;
        }

        &__name {
            font-size: 0.9375rem;
            line-height: 1.3;
        }

        &__count {
            font-size: 0.8125rem;
            color: var(--origam-color__text---secondary);
        }
    }

    @media (max-width: 900px) {
        .roadmap-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));

            &__item:nth-child(3) {
                border-inline-start: 0;
            }

            &__item:nth-child(n + 3) {
                border-block-start: 1px solid var(--origam-color__border---default);
            }
        }

        .roadmap-horizons {
            grid-template-columns: minmax(0, 1fr);
            padding-block-start: 0;

            &::before {
                inset: 0 auto 0 7px;
                inline-size: 2px;
                block-size: auto;
            }
        }

        .roadmap-horizon {
            padding: 0 0 28px 30px;

            &::before {
                inset-block-start: 4px;
            }
        }

        .roadmap-catalogue__groups {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }
</style>

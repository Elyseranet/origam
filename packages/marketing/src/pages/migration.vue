<template>
    <article
        class="migration"
        data-cy="page-migration"
    >
        <enso-page-header
            category="editorial"
            title-id="migration-title"
            install
        >
            <template #breadcrumb>
                <origam-breadcrumb
                    :items="breadcrumbItems"
                    divider="/"
                    :border="0"
                    data-cy="migration-breadcrumb"
                />
            </template>

            <template #eyebrow>
                <span>{{ t('migration.hero.badge', 'Upgrade guide') }}</span>
            </template>

            <template #title>
                {{ t('migration.hero.title', 'From origam 2 to origam 3') }}
            </template>

            <template #intro>
                {{ t('migration.hero.lead', '3.0.0 is not published yet. This guide is being written: steps marked to be confirmed can still change.') }}
            </template>
        </enso-page-header>

        <enso-section
            surface="default"
            after="header"
            class="migration-band"
            aria-labelledby="migration-steps-title"
        >
            <origam-container class="migration-band__inner home-container">
                <origam-title
                    id="migration-steps-title"
                    tag="h2"
                    class="migration-band__title"
                >
                    {{ t('migration.steps.title', 'Step by step') }}
                </origam-title>

                <origam-list
                    tag="ol"
                    class="migration-rules"
                    bg-color="transparent"
                >
                    <origam-list-item
                        v-for="step in MIGRATION_STEPS"
                        :key="step.id"
                        tag="li"
                        :ripple="false"
                        class="migration-rules__item"
                        :data-cy="`migration-step-${ step.id }`"
                    >
                        <template #wrapper>
                            <origam-title
                                tag="h3"
                                class="migration-rules__title"
                            >
                                {{ t(step.titleKey, step.titleFallback) }}
                            </origam-title>

                            <div class="migration-rules__body">
                                <origam-chip
                                    v-if="step.pending"
                                    size="small"
                                >
                                    {{ t('migration.pending', 'To be confirmed') }}
                                </origam-chip>

                                <p>{{ t(step.textKey, step.textFallback) }}</p>

                                <enso-code-block
                                    v-if="step.code"
                                    :code="step.code"
                                    :lang="step.lang"
                                    class="migration-rules__code"
                                />
                            </div>
                        </template>
                    </origam-list-item>
                </origam-list>
            </origam-container>
        </enso-section>

        <enso-section
            surface="overlay"
            after="default"
            class="migration-band"
            aria-labelledby="migration-renames-title"
        >
            <origam-container class="migration-band__inner home-container">
                <origam-title
                    id="migration-renames-title"
                    tag="h2"
                    class="migration-band__title"
                >
                    {{ t('migration.renames.title', 'Renamed') }}
                </origam-title>

                <origam-table
                    border
                    class="migration-band__table"
                    :caption="t('migration.renames.title', 'Renamed')"
                >
                    <thead>
                        <tr>
                            <th scope="col">{{ t('migration.renames.component', 'Component') }}</th>
                            <th scope="col">{{ t('migration.renames.before', 'Before') }}</th>
                            <th scope="col">{{ t('migration.renames.after', 'After') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="rename in MIGRATION_RENAMES"
                            :key="`${ rename.component }-${ rename.before }`"
                        >
                            <td><code>{{ rename.component }}</code></td>
                            <td><code>{{ rename.before }}</code></td>
                            <td><code>{{ rename.after }}</code></td>
                        </tr>
                        <tr v-if="!MIGRATION_RENAMES.length">
                            <td colspan="3">{{ pendingList }}</td>
                        </tr>
                    </tbody>
                </origam-table>

                <origam-title
                    tag="h2"
                    class="migration-band__title"
                >
                    {{ t('migration.removals.title', 'Removed') }}
                </origam-title>

                <origam-table
                    border
                    class="migration-band__table"
                    :caption="t('migration.removals.title', 'Removed')"
                >
                    <thead>
                        <tr>
                            <th scope="col">{{ t('migration.removals.name', 'Removed') }}</th>
                            <th scope="col">{{ t('migration.removals.replacement', 'Use instead') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="removal in MIGRATION_REMOVALS"
                            :key="removal.name"
                        >
                            <td><code>{{ removal.name }}</code></td>
                            <td><code>{{ removal.replacement }}</code></td>
                        </tr>
                        <tr v-if="!MIGRATION_REMOVALS.length">
                            <td colspan="2">{{ pendingList }}</td>
                        </tr>
                    </tbody>
                </origam-table>

                <origam-title
                    tag="h2"
                    class="migration-band__title"
                >
                    {{ t('migration.modules.title', 'Install only a part') }}
                </origam-title>

                <origam-chip size="small">
                    {{ t('migration.pending', 'To be confirmed') }}
                </origam-chip>

                <p class="migration-band__lead">
                    {{ t('migration.modules.text', 'Each area has its own package: core, nav, overlay, feedback, form, data, media and chart. Use the same version for all of them. Your pages will not be lighter, only the installation is.') }}
                </p>

                <enso-code-block
                    :code="MIGRATION_MODULES_CODE"
                    lang="bash"
                    data-cy="migration-modules-code"
                />
            </origam-container>
        </enso-section>
    </article>
</template>

<script setup lang="ts">
    import { computed } from 'vue'
    import { useLocaleHref } from '~/composables/useLocaleHref'
    import { useT } from '~/composables/useT'
    import {
        MIGRATION_MODULES_CODE,
        MIGRATION_REMOVALS,
        MIGRATION_RENAMES,
        MIGRATION_STEPS
    } from '~/consts/migration.const'

    const { t } = useT()
    const { localeHref } = useLocaleHref()
    definePageMeta({ ctaSurface: 'overlay', ctaPetals: true })

    const breadcrumbItems = computed(() => [
        { title: t('nav.home', 'Home'), to: localeHref('/') },
        { title: t('nav.sections.getting_started', 'Getting started') },
        { title: t('nav.migration', 'Migration') }
    ])

    const pendingList = computed(() => t('migration.list_pending', 'This list is being completed.'))

    useSeoMeta({
        title: () => t('migration.meta.title', 'Upgrade to origam 3'),
        description: () => t('migration.meta.description', 'What changes between origam 2 and origam 3, step by step, and how to install only one area of the library.'),
        ogTitle: () => t('migration.meta.title', 'Upgrade to origam 3'),
        ogDescription: () => t('migration.meta.description', 'What changes between origam 2 and origam 3, step by step, and how to install only one area of the library.')
    })

    defineExpose({})
</script>

<style scoped lang="scss">
    @use '../assets/scss/editorial';

    .migration {
        @include editorial.editorial-page;
    }

    .migration-band {
        &__inner {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            justify-items: start;
            gap: 14px;
        }

        &__title {
            margin: 0;
            font-size: clamp(1.7rem, 3vw, 2.3rem);
            font-weight: var(--home-fw-title);
            line-height: var(--home-lh-title);
            color: var(--origam-color__text---primary);
        }

        &__table {
            inline-size: 100%;
            margin-block-end: 24px;
        }

        :deep(.enso-code-block__code) {
            justify-self: stretch;
            min-inline-size: 0;
        }

        &__lead {
            margin: 0;
            max-inline-size: 60ch;
            color: var(--origam-color__text---secondary);
        }
    }

    .migration-rules {
        @include editorial.editorial-rules;

        &__body {
            grid-template-columns: minmax(0, 1fr);
        }

        :deep(.enso-code-block__code) {
            justify-self: stretch;
            min-inline-size: 0;
        }
    }
</style>

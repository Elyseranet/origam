<template>
    <article
        class="stability"
        data-cy="page-stability"
    >
        <enso-page-header
            category="editorial"
            title-id="stability-title"
            install
        >
            <template #breadcrumb>
                <origam-breadcrumb
                    :items="breadcrumbItems"
                    divider="/"
                    :border="0"
                    data-cy="stability-breadcrumb"
                />
            </template>

            <template #eyebrow>
                <span data-cy="stability-hero-badge">{{ t('stability.hero.badge', 'Versioning policy') }}</span>
            </template>

            <template #title>
                {{ t('stability.hero.title', 'Stability and versioning') }}
            </template>

            <template #intro>
                {{ heroLead }}
            </template>

            <template #default>
                <origam-btn
                    variant="text"
                    append-icon="mdi-arrow-right"
                    :href="localeHref('/changelog')"
                    data-cy="stability-hero-changelog"
                >
                    {{ t('stability.sections.breaking.cta', 'Read the changelog') }}
                </origam-btn>
            </template>
        </enso-page-header>

        <enso-section
            surface="default"
            after="header"
            class="stability-band"
            aria-labelledby="stability-anatomy-title"
            data-cy="stability-band-anatomy"
        >
            <origam-container class="stability-band__inner home-container">
                <p class="home-eyebrow">
                    {{ t('stability.sections.number.eyebrow', 'The number') }}
                </p>

                <origam-title
                    id="stability-anatomy-title"
                    tag="h2"
                    class="stability-anatomy__heading"
                    :aria-label="anatomyLabel"
                    data-cy="stability-anatomy-number"
                >
                    <template v-for="(part, index) in anatomy" :key="part.key">
                        <span
                            v-if="index > 0"
                            class="stability-anatomy__dot"
                            aria-hidden="true"
                        >.</span>
                        <span
                            class="stability-anatomy__part"
                            :class="`stability-anatomy__part--${ part.pastel }`"
                            aria-hidden="true"
                        >{{ part.value }}</span>
                    </template>
                </origam-title>

                <origam-grid
                    tag="ul"
                    class="stability-anatomy__captions"
                >
                    <origam-grid-item
                        v-for="part in anatomy"
                        :key="part.key"
                        tag="li"
                        class="stability-anatomy__caption"
                        :class="`stability-anatomy__caption--${ part.pastel }`"
                        :data-cy="`stability-anatomy-${ part.key }`"
                    >
                        <origam-title
                            tag="h3"
                            class="stability-anatomy__caption-title"
                        >
                            {{ part.title }} · {{ part.value }}
                        </origam-title>

                        <p class="stability-anatomy__caption-text">
                            {{ part.text }}
                        </p>
                    </origam-grid-item>
                </origam-grid>

                <div
                    class="stability-pin"
                    data-cy="stability-pin"
                >
                    <p class="stability-pin__text">
                        {{ pinText }}
                    </p>

                    <enso-code-block
                        :code="pinCode"
                        lang="json"
                        inline
                        data-cy="stability-pin-code"
                    />
                </div>
            </origam-container>
        </enso-section>

        <enso-section
            surface="overlay"
            after="default"
            class="stability-band"
            aria-labelledby="stability-timeline-title"
            data-cy="stability-band-timeline"
        >
            <origam-container class="stability-band__inner home-container">
                <p class="home-eyebrow">
                    {{ t('stability.sections.breaking.eyebrow', 'Breaking changes') }}
                </p>

                <origam-title
                    id="stability-timeline-title"
                    tag="h2"
                    class="stability-band__title"
                >
                    {{ t('stability.timeline.title', 'The last {count} minors', { count: timeline.length }) }}
                </origam-title>

                <p class="stability-band__lead">
                    {{ t('stability.timeline.lead', 'One entry per minor, with the breaking change flagged when there is one. The detail is in the changelog.') }}
                </p>

                <origam-list
                    tag="ol"
                    class="stability-timeline"
                    bg-color="transparent"
                    data-cy="stability-timeline"
                >
                    <origam-list-item
                        v-for="minor in timeline"
                        :key="minor.line"
                        tag="li"
                        :ripple="false"
                        class="stability-timeline__item"
                        :class="{ 'stability-timeline__item--breaking': minor.breaking }"
                        :data-cy="`stability-timeline-${ minor.line }`"
                    >
                        <template #wrapper>
                            <div class="stability-timeline__entry">
                            <span class="stability-timeline__version">{{ minor.line }}</span>

                            <span class="stability-timeline__meta">{{ minor.date }} · {{ patchLabel(minor.patchCount) }}</span>

                            <origam-chip
                                v-if="minor.breaking"
                                size="small"
                                pill
                                class="stability-timeline__chip"
                                :border="false"
                                color="var(--origam-color__text---primary)"
                                bg-color="var(--origam-color__pastel--sakura---bg)"
                                data-cy="stability-timeline-breaking"
                            >
                                {{ t('stability.timeline.breaking', 'Breaking') }}
                            </origam-chip>

                            <span
                                v-if="minor.highlight"
                                class="stability-timeline__text"
                            >{{ t(minor.highlight.textKey, minor.highlight.textFallback) }}</span>
                            </div>
                        </template>
                    </origam-list-item>
                </origam-list>

                <origam-btn
                    variant="text"
                    append-icon="mdi-arrow-right"
                    :href="localeHref('/changelog')"
                    data-cy="stability-timeline-changelog"
                >
                    {{ t('stability.sections.breaking.cta', 'Read the changelog') }}
                </origam-btn>
            </origam-container>
        </enso-section>

        <enso-section
            surface="default"
            after="overlay"
            class="stability-band"
            data-cy="stability-band-rules"
        >
            <origam-container class="stability-band__inner home-container">
                <origam-list
                    tag="ul"
                    class="stability-rules"
                    bg-color="transparent"
                >
                    <origam-list-item
                        v-for="section in sections"
                        :key="section.id"
                        tag="li"
                        :ripple="false"
                        class="stability-rules__item"
                        :data-cy="`stability-section-${ section.id }`"
                    >
                        <template #wrapper>
                            <origam-title
                                tag="h2"
                                class="stability-rules__title"
                            >
                                {{ t(section.titleKey, section.titleFallback) }}
                            </origam-title>

                            <div class="stability-rules__body">
                                <p
                                    v-for="paragraph in section.paragraphs"
                                    :key="paragraph.textKey"
                                >
                                    {{ t(paragraph.textKey, paragraph.textFallback) }}
                                </p>

                                <origam-btn
                                    v-if="section.link"
                                    variant="text"
                                    :prepend-icon="section.link.icon"
                                    :href="localeHref(section.link.href)"
                                    :data-cy="section.link.dataCy"
                                >
                                    {{ t(section.link.labelKey, section.link.labelFallback) }}
                                </origam-btn>
                            </div>
                        </template>
                    </origam-list-item>
                </origam-list>
            </origam-container>
        </enso-section>
    </article>
</template>

<script setup lang="ts">
    import { computed } from 'vue'
    import { useLocaleHref } from '~/composables/useLocaleHref'
    import { useT } from '~/composables/useT'
    import { CHANGELOG_VERSIONS } from '~/consts/changelog-versions.const'
    import {
        STABILITY_ANATOMY,
        STABILITY_PIN_TEXT_KEY,
        STABILITY_SECTIONS,
        STABILITY_SHOWN_TEXT_KEYS,
        STABILITY_TIMELINE_COUNT
    } from '~/consts/stability.const'
    import { currentChangelogVersion, splitVersion, stabilityParagraphIndex, stabilityTimeline } from '~/utils/stability.util'

    const { t, tn } = useT()
    const { localeHref } = useLocaleHref()
    definePageMeta({ ctaSurface: 'default', ctaPetals: true })

    const breadcrumbItems = computed(() => [
        { title: t('nav.home', 'Home'), to: localeHref('/') },
        { title: t('nav.sections.introduction', 'Introduction') },
        { title: t('nav.stability', 'Stability') }
    ])

    const versionCount = CHANGELOG_VERSIONS.length

    const heroLead = computed(() => t(
        'stability.hero.lead',
        `A high version number and frequent releases do not mean origam breaks often: ${ versionCount } versions are documented in the changelog. This page says what the number means and where changes are written down.`,
        { count: versionCount }
    ))

    /*********************************************************
     * Anatomie du numéro
     *
     * @description
     * Le numéro courant est lu au build dans le changelog (jamais écrit en dur) ; chaque partie reprend un
     * paragraphe existant de la page.
     ********************************************************/
    const paragraphs = stabilityParagraphIndex(STABILITY_SECTIONS)
    const currentVersion = currentChangelogVersion(CHANGELOG_VERSIONS)?.version ?? ''
    const versionParts = splitVersion(currentVersion)

    const anatomy = computed(() => STABILITY_ANATOMY.map(part => ({
        ...part,
        value: versionParts?.[part.key] ?? '',
        title: t(part.titleKey, part.titleFallback),
        text: t(part.textKey, paragraphs[part.textKey])
    })))

    const anatomyLabel = computed(() => t('stability.anatomy.label', 'Version {version}', { version: currentVersion }))

    const pinText = computed(() => t(STABILITY_PIN_TEXT_KEY, paragraphs[STABILITY_PIN_TEXT_KEY]))
    const pinCode = `"origam": "${ currentVersion }"`

    /*********************************************************
     * Frise des mineures
     ********************************************************/
    const timeline = stabilityTimeline(CHANGELOG_VERSIONS, STABILITY_TIMELINE_COUNT)

    const patchLabel = (count: number) => tn('stability.timeline.patches', count, { one: '{count} patch', other: '{count} patches' })

    /*********************************************************
     * Règles
     ********************************************************/
    const sections = computed(() => STABILITY_SECTIONS
        .map(section => ({ ...section, paragraphs: section.paragraphs.filter(paragraph => !STABILITY_SHOWN_TEXT_KEYS.includes(paragraph.textKey)) }))
        .filter(section => section.paragraphs.length > 0))

    useSeoMeta({
        title: () => t('stability.meta.title', 'Stability and versioning'),
        description: () => t('stability.meta.description', 'What the 2.x version number of origam means, why it releases often, how breaking changes are announced and what 3.0.0 will be.'),
        ogTitle: () => t('stability.meta.title', 'Stability and versioning'),
        ogDescription: () => t('stability.meta.description', 'What the 2.x version number of origam means, why it releases often, how breaking changes are announced and what 3.0.0 will be.')
    })
</script>

<style scoped lang="scss">
    @use '../assets/scss/editorial';

    .stability {
        @include editorial.editorial-page;
    }

    .stability-band {
        &__inner {
            display: grid;
            justify-items: start;
            gap: 14px;
        }

        &__title {
            margin: 0;
            font-size: clamp(1.7rem, 3vw, 2.3rem);
            font-weight: var(--home-fw-title);
            line-height: var(--home-lh-title);
            letter-spacing: var(--home-ls-title);
            text-wrap: balance;
            color: var(--origam-color__text---primary);
        }

        &__lead {
            margin: 0;
            max-inline-size: 60ch;
            font-size: var(--home-fs-lead);
            color: var(--origam-color__text---secondary);
        }
    }

    .stability-anatomy {
        &__heading {
            display: flex;
            align-items: flex-end;
            gap: 4px;
            margin: 0;
            --origam-title---font-size: clamp(4.75rem, 11vw, 8.25rem);
            --origam-title---font-weight: 700;
            --origam-title---line-height: 1;
            --origam-title---letter-spacing: -0.03em;

            color: var(--origam-color__text---primary);
        }

        &__dot {
            padding-block-end: 18px;
            color: var(--origam-color__text---secondary);
        }

        &__part {
            position: relative;
            padding-block-end: 18px;

            &::after {
                content: '';
                position: absolute;
                inset-inline: 4%;
                inset-block-end: 0;
                block-size: 12px;
                border-radius: 6px;
                background: var(--stability-part---color);
            }

            &--lavande {
                --stability-part---color: var(--origam-color__pastel--lavande---dot);
            }

            &--sakura {
                --stability-part---color: var(--origam-color__pastel--sakura---dot);
            }

            &--matcha {
                --stability-part---color: var(--origam-color__pastel--matcha---dot);
            }
        }

        &__captions {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 20px;
            inline-size: 100%;
            margin: 8px 0 0;
            padding: 0;
            list-style: none;
        }

        &__caption {
            display: grid;
            align-content: start;
            gap: 6px;
            padding-block-start: 12px;
            border-block-start: 3px solid var(--stability-part---color);

            &--lavande {
                --stability-part---color: var(--origam-color__pastel--lavande---dot);
            }

            &--sakura {
                --stability-part---color: var(--origam-color__pastel--sakura---dot);
            }

            &--matcha {
                --stability-part---color: var(--origam-color__pastel--matcha---dot);
            }
        }

        &__caption-title {
            --origam-title---font-size: 15px;
            --origam-title---font-weight: 600;
            --origam-title---letter-spacing: normal;
            --origam-title---line-height: 1.3;

            margin: 0;
            color: var(--origam-color__text---primary);
        }

        &__caption-text {
            margin: 0;
            font-size: 14px;
            line-height: 1.6;
            color: var(--origam-color__text---secondary);
        }
    }

    .stability-pin {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 36px;
        align-items: center;
        inline-size: 100%;
        margin-block-start: 28px;

        &__text {
            margin: 0;
            max-inline-size: 60ch;
            font-size: var(--home-fs-lead);
            color: var(--origam-color__text---secondary);
        }
    }

    .stability-timeline {
        position: relative;
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        inline-size: 100%;
        margin: 12px 0;
        padding: 26px 0 0;
        list-style: none;

        &::before {
            content: '';
            position: absolute;
            inset-inline: 0;
            inset-block-start: 33px;
            block-size: 2px;
            background: var(--origam-color__border---default);
        }

        &__item {
            position: relative;
            display: block;
            min-block-size: 0;
            padding: 28px 18px 0 0;

            &::before {
                content: '';
                position: absolute;
                inset-inline-start: 0;
                inset-block-start: 0;
                inline-size: 16px;
                block-size: 16px;
                border: 3px solid var(--origam-color__action--primary---bg);
                border-radius: 50%;
                background: var(--origam-color__surface---raised);
            }

            &--breaking::before {
                border-color: var(--origam-color__pastel--sakura---dot);
                background: var(--origam-color__pastel--sakura---dot);
            }
        }

        &__entry {
            display: grid;
            align-content: start;
            justify-items: start;
            gap: 8px;
        }

        &__version {
            font-size: 28px;
            font-weight: 700;
            line-height: 1;
            letter-spacing: -0.03em;
            color: var(--origam-color__text---primary);
        }

        &__meta {
            font: 400 12.5px/1 var(--origam-font__family---mono, ui-monospace, Menlo, monospace);
            color: var(--origam-color__text---secondary);
        }

        &__text {
            display: -webkit-box;
            overflow: hidden;
            font-size: 13.5px;
            line-height: 1.55;
            color: var(--origam-color__text---secondary);
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 3;
            line-clamp: 3;
        }
    }

    .stability-rules {
        inline-size: 100%;
        margin: 0;
        padding: 0;
        list-style: none;
        border-block-start: 1px solid var(--origam-color__border---default);

        &__item {
            display: grid;
            // OrigamListItem nomme trois zones : sans cela, la grille garde trois colonnes et les règles ci-dessous n'ont pas effet.
            grid-template-areas: none;
            grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
            gap: 8px 28px;
            align-items: start;
            padding-block: 22px;
            border-block-end: 1px solid var(--origam-color__border---default);
        }

        &__title {
            --origam-title---font-size: 17px;
            --origam-title---font-weight: 600;
            --origam-title---letter-spacing: normal;
            --origam-title---line-height: 1.35;

            margin: 0;
            color: var(--origam-color__text---primary);
        }

        &__body {
            display: grid;
            justify-items: start;
            gap: 10px;
            max-inline-size: 70ch;
            font-size: 15px;
            line-height: 1.6;
            color: var(--origam-color__text---secondary);

            p {
                margin: 0;
            }
        }
    }

    @media (max-width: 860px) {
        .stability-anatomy {
            &__heading {
                --origam-title---font-size: 4.75rem;
                --origam-title---letter-spacing: -0.02em;
            }

            &__captions {
                grid-template-columns: minmax(0, 1fr);
            }
        }

        .stability-pin {
            grid-template-columns: minmax(0, 1fr);
            gap: 16px;
        }

        .stability-timeline {
            grid-template-columns: minmax(0, 1fr);
            padding-block-start: 0;

            &::before {
                inset-inline: 7px auto;
                inset-block: 0;
                inline-size: 2px;
                block-size: auto;
            }

            &__item {
                padding: 0 0 22px 30px;

                &::before {
                    inset-block-start: 4px;
                }
            }
        }

        .stability-rules__item {
            grid-template-columns: minmax(0, 1fr);
        }
    }
</style>

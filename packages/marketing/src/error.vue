<template>
    <nuxt-layout>
        <section
            class="error-page"
            :aria-labelledby="TITLE_ID"
            :data-status="status"
            data-cy="error-page"
        >
            <enso-petals
                class="error-page__petals"
                :count="ERROR_PAGE_PETAL_COUNT"
            />

            <origam-container class="error-page__inner home-container">
                <p
                    class="error-page__eyebrow home-eyebrow"
                    data-cy="error-page-eyebrow"
                >
                    {{ eyebrow }}
                </p>

                <p
                    class="error-page__code"
                    aria-hidden="true"
                    data-cy="error-page-code"
                >
                    <template
                        v-for="(glyph, index) in glyphs"
                        :key="index"
                    >
                        <span
                            v-if="glyph.ring"
                            class="error-page__ring enso-art"
                            :style="ringVars"
                            data-cy="error-page-ring"
                        />
                        <span v-else>{{ glyph.text }}</span>
                    </template>
                </p>

                <origam-title
                    :id="TITLE_ID"
                    tag="h1"
                    class="error-page__title"
                    data-cy="error-page-title"
                >
                    {{ title }}
                </origam-title>

                <p
                    class="error-page__intro"
                    data-cy="error-page-intro"
                >
                    {{ intro }}
                </p>

                <nav
                    class="error-page__actions"
                    :aria-label="actionsLabel"
                    data-cy="error-page-actions"
                >
                    <origam-btn
                        v-if="isNotFound"
                        v-bind="HERO_BTN"
                        :style="HERO_BTN_VARS"
                        variant="flat"
                        :bg-color="HERO_CTA_BG"
                        :color="HERO_CTA_FG"
                        :append-icon="MDI_ICONS.ARROW_RIGHT"
                        :href="homeHref"
                        data-cy="error-page-home"
                        @click="handleHome"
                    >
                        {{ homeLabel }}
                    </origam-btn>

                    <origam-btn
                        v-else
                        v-bind="HERO_BTN"
                        :style="HERO_BTN_VARS"
                        variant="flat"
                        :bg-color="HERO_CTA_BG"
                        :color="HERO_CTA_FG"
                        :prepend-icon="MDI_ICONS.RELOAD"
                        :href="retryHref"
                        data-cy="error-page-retry"
                        @click="handleRetry"
                    >
                        {{ t('error_page.retry', 'Try again') }}
                    </origam-btn>

                    <origam-btn
                        v-if="isNotFound"
                        v-bind="HERO_BTN"
                        :style="HERO_BTN_VARS"
                        variant="flat"
                        color="primary"
                        :bg-color="HERO_CTA_OUTLINE_BG"
                        border="thin"
                        border-color="currentColor"
                        :prepend-icon="MDI_ICONS.VIEW_GRID_OUTLINE"
                        :href="componentsHref"
                        data-cy="error-page-components"
                        @click="handleComponents"
                    >
                        {{ t('error_page.components', 'Browse components') }}
                    </origam-btn>

                    <origam-btn
                        v-else
                        v-bind="HERO_BTN"
                        :style="HERO_BTN_VARS"
                        variant="flat"
                        color="primary"
                        :bg-color="HERO_CTA_OUTLINE_BG"
                        border="thin"
                        border-color="currentColor"
                        :href="homeHref"
                        data-cy="error-page-home"
                        @click="handleHome"
                    >
                        {{ homeLabel }}
                    </origam-btn>

                    <origam-btn
                        v-bind="HERO_BTN"
                        :style="HERO_BTN_VARS"
                        variant="text"
                        :prepend-icon="MDI_ICONS.MAGNIFY"
                        data-cy="error-page-search"
                        @click="handleSearch"
                    >
                        {{ t('error_page.search', 'Search the site') }}
                        <origam-kbd class="error-page__kbd">{{ SEARCH_SHORTCUT }}</origam-kbd>
                    </origam-btn>
                </nav>
            </origam-container>

            <div
                class="error-page__ground enso-art"
                :style="groundVars"
                aria-hidden="true"
                data-cy="error-page-ground"
            />
        </section>
    </nuxt-layout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { MDI_ICONS } from 'origam/enums'
import { useT } from '~/composables/useT'
import { useLocaleHref } from '~/composables/useLocaleHref'
import { useSearchPalette } from '~/composables/useSearchPalette'
import { SEARCH_SHORTCUT } from '~/consts/chrome.const'
import { ENSO_CIRCLE_OPEN, ENSO_HERO_LANDSCAPE } from '~/consts/enso.const'
import {
    ERROR_PAGE_GLYPHS,
    ERROR_PAGE_GROUND_WIDTH,
    ERROR_PAGE_NOT_FOUND_STATUS,
    ERROR_PAGE_PETAL_COUNT,
    ERROR_PAGE_RING_WIDTH
} from '~/consts/error-page.const'
import { HERO_BTN, HERO_BTN_VARS, HERO_CTA_BG, HERO_CTA_FG, HERO_CTA_OUTLINE_BG } from '~/consts/hero.const'
import { ERROR_PAGE_VARIANT } from '~/enums/error-page.enum'
import type { IErrorPageProps } from '~/interfaces/error-page.interface'
import { ensoArtVars } from '~/utils/enso.util'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Page d'erreur du site (#1749), rendue par Nuxt à la place de sa page par
 * défaut. Direction « Le cercle ouvert » : l'ensō du logo tient la place du
 * zéro de « 404 » (et des deux zéros de « 500 »), des pétales tombent, le
 * paysage du hero ferme la page. Le layout du site (barre du haut, pied de
 * page) est conservé : `<nuxt-layout>` est le seul moyen de le rendre ici.
 ********************************************************/
const props = defineProps<IErrorPageProps>()

defineEmits([])

defineSlots<Record<string, never>>()

// Nuxt impose le nom de fichier `error.vue` ; le nom du composant, lui, reste en deux mots.
defineOptions({ name: 'ErrorPage' })

/*********************************************************
 * Global
 *
 * @description
 * 404 → « page introuvable » ; tout autre statut → « erreur serveur » (texte
 * et décor 500). L'ensō et le paysage sont des fonds CSS, comme les autres
 * décors du site : décoratifs, ils ne justifient pas un `<origam-img>` qui
 * chargerait les deux modes.
 ********************************************************/
const TITLE_ID = 'error-page-title'

const { t } = useT()
const { localeHref } = useLocaleHref()

const variant = computed(() => (
    props.error.statusCode === ERROR_PAGE_NOT_FOUND_STATUS ? ERROR_PAGE_VARIANT.NOT_FOUND : ERROR_PAGE_VARIANT.SERVER
))
const isNotFound = computed(() => variant.value === ERROR_PAGE_VARIANT.NOT_FOUND)
const status = computed(() => (isNotFound.value ? ERROR_PAGE_NOT_FOUND_STATUS : 500))
const glyphs = computed(() => ERROR_PAGE_GLYPHS[variant.value])

const ringVars = ensoArtVars(ENSO_CIRCLE_OPEN, ERROR_PAGE_RING_WIDTH)
const groundVars = ensoArtVars(ENSO_HERO_LANDSCAPE, ERROR_PAGE_GROUND_WIDTH)

/*********************************************************
 * Texte
 *
 * @description
 * Les textes validés de la direction A, en EN et FR.
 ********************************************************/
const eyebrow = computed(() => (
    isNotFound.value ? t('error_page.eyebrow_404', 'Error 404') : t('error_page.eyebrow_500', 'Error 500')
))
const title = computed(() => (
    isNotFound.value ? t('error_page.title_404', "This page isn't here.") : t('error_page.title_500', 'Something broke on our side.')
))
const intro = computed(() => (
    isNotFound.value
        ? t('error_page.intro_404', 'The address leads nowhere. The page may have moved, or it never existed.')
        : t('error_page.intro_500', "The page couldn't load, and it isn't your fault. Try again in a moment.")
))
const homeLabel = computed(() => t('error_page.home', 'Back to home'))
const actionsLabel = computed(() => t('error_page.actions_label', 'Where to go'))

/*********************************************************
 * Actions
 *
 * @description
 * Les liens restent de vrais liens (`href`), donc utilisables sans JS ; le
 * clic les remplace par `clearError({ redirect })`, qui efface l'erreur ET
 * navigue (une navigation seule laisserait la page d'erreur affichée).
 * « Réessayer » recharge l'adresse qui a échoué.
 ********************************************************/
const route = useRoute()
const searchPaletteOpen = useSearchPalette()

const homeHref = computed(() => localeHref('/'))
const componentsHref = computed(() => localeHref('/components'))
const retryHref = computed(() => route.fullPath)

function leave (event: Event, redirect: string) {
    event.preventDefault()
    clearError({ redirect })
}

const handleHome = (event: Event) => leave(event, homeHref.value)
const handleComponents = (event: Event) => leave(event, componentsHref.value)

function handleRetry (event: Event) {
    event.preventDefault()
    reloadNuxtApp({ path: retryHref.value })
}

function handleSearch () {
    searchPaletteOpen.value = true
}

/*********************************************************
 * Head
 *
 * @description
 * Une page d'erreur ne s'indexe pas.
 ********************************************************/
useHead({
    title: computed(() => `${ title.value } — ${ t('brand.name', 'origam') }`),
    meta: [{ name: 'robots', content: 'noindex' }]
})

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
@property --error-ring-sweep {
    syntax: '<angle>';
    inherits: true;
    initial-value: 360deg;
}

.error-page {
    position: relative;
    overflow: clip;
    padding-block: var(--origam-space---16, 64px) 200px;

    &__inner {
        position: relative;
        z-index: 1;
        display: grid;
        justify-items: center;
        gap: var(--origam-space---5, 20px);
        text-align: center;
    }

    &__eyebrow {
        justify-content: center;
        margin: 0;
    }

    &__code {
        display: flex;
        align-items: center;
        gap: 0.04em;
        margin: 0;
        font-size: clamp(96px, 18vw, 184px);
        font-weight: 700;
        line-height: 1;
        letter-spacing: -0.04em;
        color: var(--origam-color__text---primary);
    }

    &__ring {
        inline-size: 0.86em;
        aspect-ratio: 1;
        background: var(--enso-art) center / contain no-repeat;
        mask: conic-gradient(from 200deg, #000 var(--error-ring-sweep), transparent 0);
    }

    &__title {
        margin: 0;
        font-size: clamp(30px, 5vw, 44px);
        font-weight: 700;
        line-height: 1.05;
        letter-spacing: -0.03em;
        text-wrap: balance;
        color: var(--origam-color__text---primary);
    }

    &__intro {
        margin: 0;
        max-inline-size: 46ch;
        color: var(--origam-color__text---secondary);
    }

    &__actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: var(--origam-space---3, 12px);
    }

    &__kbd {
        margin-inline-start: var(--origam-space---2, 8px);
    }

    &__petals {
        z-index: 0;
    }

    &__ground {
        position: absolute;
        inset: auto 0 0;
        block-size: 190px;
        background: var(--enso-art) center bottom / cover no-repeat;
        mask: linear-gradient(transparent, #000 45%);
        pointer-events: none;
    }
}

@media (max-width: 600px) {
    .error-page__inner {
        gap: var(--origam-space---4, 16px);
    }

    .error-page__actions {
        --origam-btn---height: 48px;
        --origam-btn---min-height: 48px;
        flex-direction: column;
        inline-size: min(100%, 14rem);
    }

    .error-page {
        padding-block: var(--origam-space---10, 40px) 150px;

        &__ground {
            block-size: 140px;
        }
    }
}

@media (prefers-reduced-motion: no-preference) {
    .error-page__ring {
        animation: error-ring-draw 1.8s cubic-bezier(0.6, 0, 0.2, 1) 0.2s both;
    }
}

@keyframes error-ring-draw {
    from {
        --error-ring-sweep: 0deg;
    }

    to {
        --error-ring-sweep: 360deg;
    }
}
</style>

<template>
  <article
    class="installation"
    data-cy="page-installation"
  >
    <enso-page-header
      family="editorial"
      title-id="installation-title"
    >
      <template #breadcrumb>
        <origam-breadcrumb
          :items="breadcrumbItems"
          divider="/"
          :border="0"
          data-cy="installation-breadcrumb"
        />
      </template>

      <template #eyebrow>
        <span data-cy="installation-hero-badge">{{ t('installation.hero.badge', 'npm install origam') }}</span>
      </template>

      <template #title>
        {{ t('installation.hero.title_line1', 'Up and running') }}
        {{ t('installation.hero.title_line2', 'in minutes.') }}
      </template>

      <template #intro>
        {{ t('installation.hero.subtitle', 'Install origam, register the plugin and build with 97 Vue 3 component families.') }}
      </template>
    </enso-page-header>

    <enso-section
      v-for="(step, index) in stepViews"
      :key="step.id"
      :surface="step.surface"
      :after="step.after"
      class="installation-band"
      :class="{ 'installation-band--flipped': index % 2 === 0 }"
      :aria-labelledby="`installation-${ step.id }-title`"
      :data-cy="`installation-step-${ step.id }`"
    >
      <origam-container class="installation-band__stage home-container">
        <div
          class="installation-band__art"
          aria-hidden="true"
          data-cy="installation-art"
        >
          <span class="installation-band__wash" />
          <div
            class="installation-band__img enso-art"
            :class="{ 'installation-band__img--wide': step.artWide, 'installation-band__img--faded': step.artFaded }"
            :style="step.artVars"
          />
          <span
            class="installation-band__seal enso-art"
            :style="sealVars"
            data-cy="installation-seal"
          >
            <span class="installation-band__number">{{ index + 1 }}</span>
          </span>
        </div>

        <div class="installation-band__text">
          <p
            v-if="step.eyebrowKey"
            class="home-eyebrow"
          >
            {{ t(step.eyebrowKey, step.eyebrowFallback) }}
          </p>

          <origam-title
            :id="`installation-${ step.id }-title`"
            tag="h2"
            class="installation-band__title"
          >
            {{ t(step.titleKey, step.titleFallback) }}
          </origam-title>

          <p class="installation-band__desc">
            {{ t(step.descriptionKey, step.descriptionFallback) }}
          </p>

          <p
            v-if="activeSnippet(step).subKey"
            class="installation-band__sub"
          >
            {{ t(activeSnippet(step).subKey!, activeSnippet(step).subFallback) }}
          </p>

          <origam-theme-provider
            mode="dark"
            class="installation-band__ink"
          >
            <origam-code
              :code="activeSnippet(step).code"
              :lang="activeSnippet(step).lang"
              copyable
              class="installation-band__code"
              :data-cy="activeSnippet(step).dataCy"
            >
              <template #header="{ copy, copied }">
                <origam-tabs
                  v-if="step.snippets.length > 1"
                  v-model="activeValues[step.id]"
                  variant="underline"
                  color="primary"
                  class="installation-band__tabs"
                  :aria-label="t(step.tabsLabelKey!, step.tabsLabelFallback)"
                >
                  <origam-tab
                    v-for="snippet in step.snippets"
                    :key="snippet.value"
                    :value="snippet.value"
                  >
                    {{ snippet.label ?? t(snippet.labelKey!, snippet.labelFallback) }}
                  </origam-tab>
                </origam-tabs>

                <span
                  v-else
                  class="installation-band__filename"
                  data-cy="origam-code-filename"
                >{{ activeSnippet(step).filename }}</span>

                <origam-btn
                  variant="flat"
                  size="small"
                  prepend-icon="mdi-content-copy"
                  class="installation-band__copy"
                  :data-cy="`${ activeSnippet(step).dataCy }-copy`"
                  @click="copy"
                >
                  {{ copied ? t('installation.steps.install.copied', 'Copied') : t('installation.steps.install.copy', 'Copy') }}
                </origam-btn>
              </template>
            </origam-code>
          </origam-theme-provider>

          <p
            v-if="step.noteKey"
            class="installation-band__note"
          >
            {{ t(step.noteKey, step.noteFallback) }}
          </p>
        </div>
      </origam-container>
    </enso-section>

    <enso-section
      :surface="INSTALLATION_PEER_DEPS_SURFACE"
      :after="INSTALLATION_STEPS[INSTALLATION_STEPS.length - 1]!.surface"
      class="installation-peer-deps"
      aria-labelledby="installation-peer-deps-title"
      data-cy="installation-peer-deps"
    >
      <origam-container class="home-container">
        <header class="installation-section">
          <p class="home-eyebrow">
            {{ t('installation.peer_deps.eyebrow', 'REQUIREMENTS') }}
          </p>

          <origam-title
            id="installation-peer-deps-title"
            tag="h2"
            class="installation-section__title"
          >
            {{ t('installation.peer_deps.title', 'Peer dependencies.') }}
          </origam-title>

          <p class="installation-section__subtitle">
            {{ t('installation.peer_deps.subtitle', 'origam has a minimal footprint. Vue 3 is the only mandatory peer — everything else is optional and tree-shaken when unused.') }}
          </p>
        </header>

        <origam-grid
          tag="ul"
          class="installation-peer-deps__list"
          :aria-label="t('installation.peer_deps.table_caption', 'Peer dependencies')"
          data-cy="installation-peer-deps-list"
        >
          <origam-grid-item
            v-for="dep in peerDeps"
            :key="dep.pkg"
            tag="li"
            :data-cy="`peer-dep-${ dep.pkg }`"
          >
            <origam-card
              rounded="lg"
              border
              border-color="var(--origam-color__border---subtle)"
              bg-color="var(--origam-color__surface---raised)"
              elevation="none"
              class="installation-peer-deps__card"
            >
              <origam-chip
                size="small"
                variant="outlined"
                :color="dep.mandatory ? 'primary' : undefined"
                class="installation-peer-deps__tag"
              >
                {{ dep.mandatory ? t('installation.peer_deps.tag_required', 'Required') : t('installation.peer_deps.tag_optional', 'Optional') }}
              </origam-chip>

              <origam-code
                :code="dep.pkg"
                lang="plaintext"
                compact
                :copyable="false"
                class="installation-peer-deps__code"
              />

              <origam-code
                :code="dep.required"
                lang="plaintext"
                compact
                :copyable="false"
                class="installation-peer-deps__code installation-peer-deps__code--version"
              />

              <p class="installation-peer-deps__used-by">
                {{ t(dep.usedByKey, dep.usedByKey) }}
              </p>
            </origam-card>
          </origam-grid-item>
        </origam-grid>

        <p class="installation-peer-deps__note">
          {{ t('installation.peer_deps.node_note', 'Node >= 22 is required to build origam from source. Consumers need only Vue 3.5+ at runtime.') }}
        </p>
      </origam-container>
    </enso-section>

    <home-cta
      surface="overlay"
      title-id="installation-cta-title"
      :title="t('installation.cta.title', 'Ready to build?')"
      :description="t('installation.cta.description', 'Explore the full component catalogue, browse interactive stories, or dive into the source on GitHub.')"
      :actions-label="t('installation.cta.actions_label', 'Explore origam')"
      :actions="INSTALLATION_CTA_ACTIONS"
      data-cy="installation-cta"
    />
  </article>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import { useLocaleHref } from '~/composables/useLocaleHref'
import { useT } from '~/composables/useT'
import { ENSO_SEAL } from '~/consts/enso.const'
import { INSTALLATION_PEER_DEPS, INSTALLATION_PEER_DEPS_SURFACE, INSTALLATION_STEPS } from '~/consts/installation.const'
import { INSTALLATION_CTA_ACTIONS } from '~/consts/editorial-cta.const'
import type { IInstallationSnippet, IInstallationStep } from '~/interfaces/installation.interface'
import { ensoArtVars } from '~/utils/enso.util'

const { t } = useT()
const { localeHref } = useLocaleHref()

const breadcrumbItems = computed(() => [
    { title: t('nav.home', 'Home'), to: localeHref('/') },
    { title: t('nav.sections.getting_started', 'Getting started') },
    { title: t('nav.installation', 'Installation') }
])

useSeoMeta({
    title: () => t('installation.meta.title', 'Installation · origam design system'),
    description: () => t('installation.meta.description', 'Install origam with npm i origam, register the plugin and render your first component. 97 Vue 3 families, Nuxt module included.'),
    ogTitle: () => t('installation.meta.title', 'Installation · origam design system'),
    ogDescription: () => t('installation.meta.description', 'Install origam with npm i origam, register the plugin and render your first component. 97 Vue 3 families, Nuxt module included.')
})

const peerDeps = computed(() => INSTALLATION_PEER_DEPS)

/** Chaque bande porte son fond, la bande qui la précède (`after` d'`EnsoSection`) et ses variables d'illustration. */
const stepViews = INSTALLATION_STEPS.map((step, index) => ({
    ...step,
    after: index === 0 ? 'header' as const : INSTALLATION_STEPS[index - 1]!.surface,
    artVars: ensoArtVars(step.art, step.artWidth)
}))
const sealVars = ensoArtVars(ENSO_SEAL, 340)

/** Onglet actif de chaque bande ; une bande à un seul extrait n'a pas d'onglet. */
const activeValues = reactive<Record<string, string>>(Object.fromEntries(INSTALLATION_STEPS.map(step => [step.id, step.snippets[0]!.value])))
const activeSnippet = (step: IInstallationStep): IInstallationSnippet =>
    step.snippets.find(snippet => snippet.value === activeValues[step.id]) ?? step.snippets[0]!
</script>

<style scoped lang="scss">
@use '../assets/scss/editorial';

.installation {
    @include editorial.editorial-page;
}

.installation-section {
    @include editorial.editorial-header;
}

// Une bande : l'illustration d'un côté avec son sceau, le texte et le code de l'autre ; une bande sur deux est inversée.
.installation-band {
    &__stage {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        grid-template-areas: 'art text';
        align-items: center;
        column-gap: 56px;
    }

    &--flipped &__stage {
        grid-template-areas: 'text art';
    }

    &__art {
        grid-area: art;
        position: relative;
        display: grid;
        place-items: center;
        min-block-size: 380px;
    }

    &__wash {
        position: absolute;
        inset: 8% 4%;
        border-radius: 50%;
        background: radial-gradient(closest-side, color-mix(in srgb, var(--origam-color__accent---base) 16%, transparent), transparent);
    }

    &__img {
        position: relative;
        z-index: 1;
        inline-size: 100%;
        block-size: 380px;
        background: var(--enso-art) center / contain no-repeat;

        &--wide {
            block-size: 300px;
        }

        // Le bourgeon garde sa taille d'origine et se fond vers le haut et la droite.
        &--faded {
            inline-size: min(100%, 440px);
            block-size: 306px;
            mask: linear-gradient(to bottom, transparent, #000 30%), linear-gradient(to left, transparent, #000 22%);
            mask-composite: intersect;
        }
    }

    // Le grand sceau : l'enso du kit, le chiffre de l'étape dedans (même motif que le « 97 » de la home).
    &__seal {
        --installation-seal-size: 150px;

        position: absolute;
        z-index: 2;
        inset-block-start: 0;
        inset-inline-start: 0;
        display: grid;
        place-items: center;
        inline-size: var(--installation-seal-size);
        aspect-ratio: 1;
        container-type: inline-size;
        background: var(--enso-art) center / contain no-repeat;
    }

    &--flipped &__seal {
        inset-inline-start: auto;
        inset-inline-end: 0;
    }

    &__number {
        font-size: 44cqi;
        font-weight: 700;
        line-height: 1;
        letter-spacing: -0.04em;
        translate: -4% 2%;
        color: var(--origam-color__text---primary);
    }

    &__text {
        grid-area: text;
        display: grid;
        align-content: start;
        gap: 12px;
        min-inline-size: 0;
    }

    &__title {
        margin: 0;
        font-size: clamp(1.6rem, 2.8vw, 2.2rem);
        font-weight: 700;
        line-height: 1.1;
        letter-spacing: -0.03em;
        color: var(--origam-color__text---primary);
    }

    &__desc,
    &__sub,
    &__note {
        margin: 0;
        color: var(--origam-color__text---secondary);
    }

    &__desc {
        max-inline-size: 52ch;
    }

    &__sub,
    &__note {
        font-size: 14px;
        line-height: var(--home-lh-body);
        max-inline-size: 60ch;
    }

    // Le bloc de code est une île sombre dans les deux modes (`origam-theme-provider mode="dark"`).
    &__ink {
        margin-block-start: 10px;
        min-inline-size: 0;
    }

    &__code {
        --origam-code---background-color: var(--origam-color__surface---sunken);
        --origam-code---border-color: var(--origam-color__border---subtle);
        --origam-code---border-radius: 16px;
        --origam-code---padding-block: 18px;
        --origam-code---padding-inline: 20px;
        --origam-code---font-size: 13.5px;
        --origam-code---line-height: 1.75;
        --origam-code__header---background-color: transparent;
        --origam-code__header---padding-block: 8px;
        --origam-code__header---padding-inline: 14px;

        box-shadow: 0 24px 60px -34px color-mix(in srgb, var(--origam-color__neutral---900) 80%, transparent);

        // Sur l'île sombre, la coloration est celle du thème sombre de shiki, même sous un thème clair.
        :deep(.origam-code__code span) {
            color: var(--shiki-dark);
        }

        :deep(.shiki) {
            background-color: transparent;
        }

        :deep(.origam-code__header) {
            align-items: stretch;
            gap: var(--origam-space---4, 1rem);
            overflow-x: auto;
            scrollbar-width: none;
        }
    }

    &__filename {
        align-self: center;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--origam-color__text---secondary);
    }

    &__tabs {
        align-self: stretch;
        --origam-tabs---border-width: 0;
    }

    &__copy {
        flex-shrink: 0;
        align-self: center;
        margin-inline-start: auto;
        --origam-btn---background-color: var(--origam-color__amber---400);
        --origam-btn---color: var(--origam-color__neutral---900);
    }
}

.installation-peer-deps {
    &__list {
        list-style: none;
        margin: 0;
        padding: 0;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
        gap: 16px;
    }

    &__card {
        display: grid;
        justify-items: start;
        gap: 6px;
        block-size: 100%;
        padding: 20px 22px;

        :deep(.origam-card__content) {
            display: grid;
            justify-items: start;
            gap: 6px;
        }
    }

    &__code {
        --origam-code---background-color: transparent;
        --origam-code---border-width: 0;
        --origam-code---padding-block: 0;
        --origam-code---padding-inline: 0;
        --origam-code__compact---padding-block: 0;
        --origam-code__compact---padding-inline: 0;
        --origam-code---font-size: 17px;

        font-weight: 700;

        &--version {
            --origam-code---font-size: 13px;
            font-weight: 600;
        }
    }

    &__used-by {
        margin: 0;
        font-size: 14px;
        color: var(--origam-color__text---secondary);
    }

    &__note {
        margin-block-start: 24px;
        font-size: 14px;
        color: var(--origam-color__text---secondary);
        max-inline-size: 70ch;
    }
}

@media (max-width: 900px) {
    .installation-band {
        &__stage,
        &--flipped &__stage {
            grid-template-columns: minmax(0, 1fr);
            grid-template-areas: 'art' 'text';
            row-gap: 8px;
        }

        &__art {
            min-block-size: 200px;
        }

        &__img {
            block-size: 200px;

            &--wide {
                block-size: 150px;
            }

            &--faded {
                block-size: 160px;
            }
        }

        &__seal {
            --installation-seal-size: 96px;
        }
    }
}
</style>

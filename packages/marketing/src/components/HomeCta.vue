<template>
  <section
    class="home-cta"
    :style="skyStyle"
    aria-labelledby="cta-title"
    data-cy="cta"
  >
    <origam-parallax
      class="home-cta__scene"
      easing="ease-out"
      aria-hidden="true"
      data-cy="cta-scene"
    >
      <origam-parallax-layer
        v-for="plane in planes"
        :key="plane.key"
        class="home-cta__layer"
        :speed="plane.speed"
        :data-cy="`cta-plane-${plane.key}`"
      >
        <div
          class="home-cta__plane"
          :class="plane.classes"
          :style="plane.style"
        />
      </origam-parallax-layer>
    </origam-parallax>

    <div class="home-cta__copy">
      <origam-title
        id="cta-title"
        tag="h2"
        class="home-cta__title"
        data-cy="cta-title"
      >
        {{ t('cta.title', 'Install origam.') }}
      </origam-title>

      <p
        class="home-cta__description"
        data-cy="cta-description"
      >
        {{ t('cta.description', 'One command, then the plugin and a first component. On Nuxt, one module to add.') }}
      </p>

      <div
        class="home-cta__command"
        role="group"
        :aria-label="t('cta.command_label', 'Install command')"
        data-cy="cta-command"
      >
        <span
          class="home-cta__prompt"
          aria-hidden="true"
        >$</span>
        <code
          class="home-cta__code"
          data-cy="cta-command-text"
        >{{ CTA_INSTALL_COMMAND }}</code>
        <origam-btn
          v-bind="CTA_BTN"
          class="home-cta__btn home-cta__copy-btn"
          variant="flat"
          :bg-color="CTA_SUN_COLOR"
          :color="CTA_INK_COLOR"
          :prepend-icon="copyIcon"
          data-cy="cta-copy"
          @click="handleCopy"
        >
          {{ copyLabel }}
        </origam-btn>
      </div>

      <p
        class="home-cta__alternatives"
        data-cy="cta-alternatives"
      >
        {{ t('cta.alternatives', 'or') }}
        <template
          v-for="(command, index) in CTA_INSTALL_ALTERNATIVES"
          :key="command"
        >
          <span
            v-if="index > 0"
            aria-hidden="true"
          > · </span>
          <code>{{ command }}</code>
        </template>
      </p>

      <origam-btn
        v-bind="CTA_BTN"
        class="home-cta__btn home-cta__btn--line"
        variant="outlined"
        :color="CTA_LINE_COLOR"
        :prepend-icon="MDI_ICONS.GITHUB"
        :href="MARKETING_DEFAULTS.githubRepo"
        target="_blank"
        rel="noopener noreferrer"
        data-cy="cta-github"
      >
        {{ t('cta.github', 'View the GitHub repository') }}
      </origam-btn>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { MDI_ICONS } from 'origam/enums'
import { useCopy } from '~/composables/useCopy'
import { useT } from '~/composables/useT'
import { CTA_BTN, CTA_INK_COLOR, CTA_INSTALL_ALTERNATIVES, CTA_INSTALL_COMMAND, CTA_LINE_COLOR, CTA_SUN_COLOR, CTA_SURFACE_BG } from '~/consts/cta.const'
import { MARKETING_DEFAULTS } from '~/consts/marketing.const'
import type { ICtaProps } from '~/interfaces/cta.interface'
import { ctaPlaneViews } from '~/utils/enso.util'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Bande finale « Crépuscule » (#1596), globale depuis #1619 : une seule instance, dans
 * `layouts/default.vue`, entre le contenu et le pied de page. Pleine largeur, sans carte ni
 * pinceau : le ciel descend de la surface de la dernière section de la page vers le violet
 * profond, trois plans de paysage montent du bas, le texte est centré dans le ciel. Elle suit
 * le mode du site (`data-mode`). Le texte est le même partout : installer origam.
 ********************************************************/
const props = defineProps<ICtaProps>()

defineEmits([])

defineSlots<Record<string, never>>()

const { t } = useT()

/*********************************************************
 * Plans
 *
 * @description
 * Les plans de `CTA_PLANES` avec leurs variables CSS (`--enso-art-*`), statiques.
 * Chacun est posé dans une `OrigamParallaxLayer` : le défilement les déplace à
 * leur vitesse, sans pointeur (le CTA ne réagit pas à la souris). `easing="ease-out"`
 * choisit le chemin JS du DS : le chemin CSS (`linear`) anime aussi l'axe X, et pose
 * sa classe `--css-driven` côté client seulement (hydration mismatch).
 ********************************************************/
const planes = ctaPlaneViews()

/*********************************************************
 * Copie & ciel
 *
 * @description
 * `useCopy` remet `copied` à faux après 2 s : le bouton passe de « Copier » à « Copié » le
 * temps de la confirmation. `skyStyle` pose le fond de départ du ciel : la surface de la
 * dernière section de la page.
 ********************************************************/
const { copied, copy } = useCopy()

const copyLabel = computed(() => (copied.value ? t('cta.copied', 'Copied') : t('cta.copy', 'Copy')))
const copyIcon = computed(() => (copied.value ? MDI_ICONS.CHECK : MDI_ICONS.CONTENT_COPY))
const skyStyle = computed(() => ({ '--home-cta-bg': CTA_SURFACE_BG[props.surface] }))

const handleCopy = () => {
    copy(CTA_INSTALL_COMMAND)
}

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.home-cta {
    --home-cta-bg: var(--origam-color__surface---sunken);
    --home-cta-deep-start: var(--origam-color__brand-deep---start);
    --home-cta-deep-end: var(--origam-color__brand-deep---end);
    --home-cta-sky:
        var(--home-cta-bg) 0,
        var(--home-cta-bg) 24%,
        color-mix(in srgb, var(--home-cta-bg) 92%, var(--origam-color__primary---800)) 40%,
        color-mix(in srgb, var(--home-cta-bg) 58%, var(--origam-color__primary---700)) 54%,
        color-mix(in srgb, var(--origam-color__primary---400) 82%, var(--home-cta-deep-start)) 66%,
        color-mix(in srgb, var(--origam-color__primary---500) 48%, var(--home-cta-deep-start)) 78%,
        var(--home-cta-deep-start) 88%,
        var(--home-cta-deep-end) 100%;
    --home-cta-line: var(--origam-color__primary---600);
    --home-cta-ink: var(--origam-color__brand-deep---ink);
    --home-cta-foreground-filter: brightness(0.55) saturate(1.1);

    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    overflow: clip;
    min-block-size: 53rem;
    background: linear-gradient(180deg, var(--home-cta-sky));
    color: var(--origam-color__text---primary);

    &::after {
        content: '';
        position: absolute;
        inset: auto 0 0;
        block-size: 13.75rem;
        pointer-events: none;
        background: linear-gradient(
            color-mix(in srgb, var(--home-cta-deep-end) 0%, transparent),
            color-mix(in srgb, var(--home-cta-deep-end) 35%, transparent) 35%,
            color-mix(in srgb, var(--home-cta-deep-end) 80%, transparent) 70%,
            var(--home-cta-deep-end) 100%
        );
    }

    .home-cta__scene {
        position: absolute;
        inset: 0;
        pointer-events: none;
    }

    &__layer {
        pointer-events: none;
    }

    &__plane {
        position: absolute;
        inset-inline-start: -3%;
        inline-size: 106%;
        aspect-ratio: var(--enso-art-ratio);
        background: var(--enso-art) center / 100% 100% no-repeat;

        &--mountains {
            inset-block-end: 10px;
            opacity: 0.6;
        }

        &--ridge {
            inset-block-end: -40px;
            opacity: 0.85;
        }

        &--foreground {
            inset-block-end: -200px;
            filter: var(--home-cta-foreground-filter);
        }
    }

    &__copy {
        position: relative;
        z-index: 1;
        display: grid;
        justify-items: center;
        gap: 22px;
        inline-size: 100%;
        margin-block-end: auto;
        padding: 72px var(--site-gutter) 0;
        text-align: center;
    }

    &__title {
        margin: 0;
        max-inline-size: 18ch;
        font-size: var(--home-fs-h2-cta);
        text-wrap: balance;
        color: var(--origam-color__text---primary);
    }

    &__description {
        margin: 0;
        max-inline-size: 46ch;
        font-size: 16.5px;
        line-height: 1.6;
        color: var(--origam-color__text---primary);
    }

    &__command {
        display: flex;
        align-items: center;
        gap: 4px;
        min-block-size: 60px;
        padding: 6px 6px 6px 22px;
        border: 1.5px solid color-mix(in srgb, var(--home-cta-line) 45%, transparent);
        border-radius: 14px;
        background: color-mix(in srgb, var(--origam-color__surface---raised) 88%, transparent);
        box-shadow: 0 10px 30px -18px color-mix(in srgb, var(--home-cta-deep-end) 60%, transparent);
        font-family: var(--origam-font__family---mono, monospace);
        font-size: 18px;
        font-weight: 600;
        line-height: 1;
        color: var(--origam-color__text---primary);
    }

    &__prompt {
        margin-inline-end: 10px;
        color: var(--home-cta-line);
        user-select: none;
    }

    &__code {
        margin-inline-end: 18px;
        font: inherit;
    }

    &__alternatives {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0 0.6em;
        margin: -6px 0 0;
        font-size: 13.5px;
        color: var(--origam-color__text---primary);
        opacity: 0.85;

        code {
            font-family: var(--origam-font__family---mono, monospace);
            font-size: 13px;
        }
    }

    .home-cta__btn {
        --origam-btn---min-height: 48px;
        --origam-btn---font-size: 15px;
        --origam-btn---border-radius: 10px;
    }

    .home-cta__btn--line {
        --origam-btn---border-color: var(--home-cta-line);
        --origam-btn---border-width: 1.5px;
    }
}

@media (max-width: 48rem) {
    .home-cta {
        min-block-size: 52.5rem;

        &__copy {
            padding-block-start: 56px;
        }

        &__command {
            padding-inline-start: 16px;
            font-size: 15px;
        }

        &__code {
            margin-inline-end: 8px;
        }

        &__plane {
            inset-inline-start: 50%;
            inline-size: auto;
            translate: -50% 0;

            &--mountains {
                block-size: 220px;
                inset-block-end: 100px;
            }

            &--ridge {
                block-size: 170px;
                inset-block-end: 20px;
            }

            &--foreground {
                block-size: 300px;
                inset-block-end: -120px;
            }
        }
    }
}
</style>

<style lang="scss">
@mixin dark-tokens {
    --home-cta-bg: var(--origam-color__surface---overlay);
    --home-cta-sky:
        var(--home-cta-bg) 0,
        var(--home-cta-bg) 26%,
        color-mix(in srgb, var(--origam-color__surface---overlay) 85%, var(--origam-color__primary---800)) 42%,
        color-mix(in srgb, var(--origam-color__primary---900) 82%, var(--origam-color__primary---800)) 58%,
        var(--home-cta-deep-start) 76%,
        var(--home-cta-deep-end) 100%;
    --home-cta-line: var(--origam-color__primary---500);
    --home-cta-foreground-filter: none;
    --home-cta-ink: var(--origam-color__surface---default);
}

:root[data-mode='dark'] .home-cta {
    @include dark-tokens;
}

@media (prefers-color-scheme: dark) {
    :root:not([data-mode]) .home-cta {
        @include dark-tokens;
    }
}
</style>

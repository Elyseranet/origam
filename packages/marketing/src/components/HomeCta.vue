<template>
  <section
    class="home-cta"
    :style="skyStyle"
    aria-labelledby="cta-title"
    data-cy="cta"
  >
    <origam-parallax
      class="home-cta__scene"
      aria-hidden="true"
      data-cy="cta-scene"
    >
      <div
        class="home-cta__glow"
        data-cy="cta-glow"
      />

      <div
        class="home-cta__sun enso-art"
        :style="sunset.sun"
        data-cy="cta-sun"
      />

      <origam-parallax-layer
        v-for="plane in planes"
        :key="plane.key"
        class="home-cta__layer"
        :speed="plane.speed"
        :data-cy="`cta-plane-${plane.key}`"
      >
        <div
          v-if="plane.silhouette"
          class="home-cta__sil"
          :style="sunset.sil"
          data-cy="cta-sil"
        />

        <div
          class="home-cta__plane"
          :class="plane.classes"
          :style="plane.style"
        />
      </origam-parallax-layer>

      <enso-petals
        v-if="petals"
        class="home-cta__petals"
        :count="CTA_PETAL_COUNT"
        data-cy="cta-petals"
      />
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

      <origam-code
        class="home-cta__command"
        compact
        :copyable="false"
        lang="bash"
        :prompt="CTA_INSTALL_PROMPT"
        :code="CTA_INSTALL_COMMAND"
        :scroller-aria-label="t('cta.command_label', 'Install command')"
        data-cy="cta-command"
      >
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
      </origam-code>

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
import { CTA_BTN, CTA_PETAL_COUNT, CTA_INK_COLOR, CTA_INSTALL_ALTERNATIVES, CTA_INSTALL_COMMAND, CTA_INSTALL_PROMPT, CTA_LINE_COLOR, CTA_SUN_COLOR, CTA_SURFACE_BG } from '~/consts/cta.const'
import { MARKETING_DEFAULTS } from '~/consts/marketing.const'
import type { ICtaProps } from '~/interfaces/cta.interface'
import { ctaPlaneViews, ctaSunsetVars } from '~/utils/enso.util'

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
 * leur vitesse, sans pointeur (le CTA ne réagit pas à la souris). Chemin CSS du DS (`linear`,
 * corrigé par #1603) : `view()` tourne avant l'hydratation, sans timer JS. Le soleil descend sur
 * la frise `--home-cta-dusk` de la scène (`view-timeline`), pas sur lui-même ; sa silhouette
 * (`home-cta__sil`) est posée DANS la couche des montagnes : elle suit le plan à chaque image.
 ********************************************************/
const planes = ctaPlaneViews()
const sunset = ctaSunsetVars()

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
    --home-cta-glow-mix: 50%;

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
        container-type: size;
        view-timeline: --home-cta-dusk block;
    }

    &__layer {
        pointer-events: none;
    }

    &__sun {
        --home-cta-sun-size: clamp(110px, 14cqw, 210px);

        position: absolute;
        inset-inline-end: calc(21cqw - var(--home-cta-sun-size) / 2);
        inset-block-end: calc(10px + 18.8cqw - var(--home-cta-sun-size) / 2);
        inline-size: var(--home-cta-sun-size);
        aspect-ratio: var(--enso-art-ratio);
        background: var(--enso-art) center / contain no-repeat;
        translate: 0 0;
    }

    &__glow {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0.5;
        background: radial-gradient(
            ellipse 34% 22% at 79% calc(100% - 10px - 18.8cqw),
            color-mix(in srgb, var(--origam-color__sun---500) var(--home-cta-glow-mix), transparent),
            transparent 70%
        );
    }

    &__sil {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, var(--home-cta-sky));
        mask: var(--home-cta-sil) 50% calc(100% - 10px) / 106% auto no-repeat;
    }

    &__petals {
        --enso-petals---size: 26px;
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

    .home-cta__command {
        --origam-code---background-color: color-mix(in srgb, var(--origam-color__surface---raised) 88%, transparent);
        --origam-code---border-color: color-mix(in srgb, var(--home-cta-line) 45%, transparent);
        --origam-code---border-width: 1.5px;
        --origam-code---border-radius: 14px;
        --origam-code---color: var(--origam-color__text---primary);
        --origam-code---font-size: 18px;
        --origam-code__prompt---color: var(--home-cta-line);
        --origam-code__compact---padding-block: 6px;
        --origam-code__compact---padding-inline: 22px 6px;
        --origam-code__compact---gap: 10px;

        min-block-size: 60px;
        box-shadow: 0 10px 30px -18px color-mix(in srgb, var(--home-cta-deep-end) 60%, transparent);
        font-weight: 600;
    }

    .home-cta__copy-btn {
        margin-inline-start: 8px;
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

        .home-cta__command {
            --origam-code---font-size: 15px;
            --origam-code__compact---padding-inline: 16px 6px;
        }

        &__sun {
            --home-cta-sun-size: 90px;

            inset-inline-end: 15px;
            inset-block-end: calc(280px - var(--home-cta-sun-size) / 2);
        }

        &__glow {
            background: radial-gradient(
                ellipse 60% 16% at 85% calc(100% - 280px),
                color-mix(in srgb, var(--origam-color__sun---500) var(--home-cta-glow-mix), transparent),
                transparent 70%
            );
        }

        &__sil {
            mask-size: auto 220px;
            mask-position: 50% calc(100% - 100px);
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

@media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
        .home-cta__sun {
            animation: home-cta-set linear both;
            animation-timeline: --home-cta-dusk;
            animation-range: entry 0% exit 20%;
        }

        .home-cta__glow {
            animation: home-cta-glow linear both;
            animation-timeline: --home-cta-dusk;
            animation-range: entry 0% exit 20%;
        }

        @keyframes home-cta-set {
            0% {
                translate: 0 -190%;
            }

            30% {
                translate: 0 -120%;
            }

            55% {
                translate: 0 -50%;
            }

            78% {
                translate: 0 0;
            }

            100% {
                translate: 0 36%;
            }
        }

        @keyframes home-cta-glow {
            from {
                opacity: 0.05;
            }

            70% {
                opacity: 0.75;
            }

            to {
                opacity: 0.45;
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
    --home-cta-glow-mix: 36%;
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

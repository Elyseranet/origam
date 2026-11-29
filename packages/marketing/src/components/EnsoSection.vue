<template>
  <section
    class="enso-section"
    :class="classes"
    :style="maskVars"
    :data-surface="surface"
    :data-junction="junction"
    data-enso-section
  >
    <slot name="default" />
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ENSO_SECTION_JUNCTION } from '~/enums/enso-section.enum'
import type { IEnsoSectionProps, IEnsoSectionSlots } from '~/interfaces/enso.interface'
import { ensoSectionJunction, ensoSectionMaskVars } from '~/utils/enso.util'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Une bande de page (#1620) : un fond (`surface`) et, selon ce qui la précède
 * (`after`), la jonction que la bande qui ENTRE peint dans sa propre couleur.
 *
 *   <enso-page-header …/>
 *   <enso-section surface="overlay" after="header">  lavis court sous l'en-tête
 *   <enso-section surface="default" after="overlay"> bord de pinceau sec
 *   <enso-section surface="sunken"  after="default"> double lavis
 *   <enso-section surface="default" after="default"> rien (même fond)
 *
 * `after` = la `surface` de la bande d'avant, ou `header` juste sous
 * `EnsoPageHeader` ; absent, aucune jonction. Vers la scène du CTA : rien, le
 * ciel part de la dernière couleur. Blocs courts de même famille : UNE bande
 * partagée, pas une alternance. Aucun pinceau violet ou doré aux jonctions.
 * Le contenu (conteneur, titres) reste à la page ; la bande règle le fond,
 * l'espacement vertical et la jonction. Le mode sombre garde `overlay` pour
 * `sunken` (le sunken sombre est trop proche de l'encre), comme la home.
 ********************************************************/
const props = withDefaults(defineProps<IEnsoSectionProps>(), {
    surface: 'default',
    after: undefined
})

defineEmits([])

defineSlots<IEnsoSectionSlots>()

/*********************************************************
 * Jonction
 *
 * @description
 * Pure fonction de (`after`, `surface`) : la même table pour toutes les pages.
 * Les masques de pinceau ne sont posés que si la jonction en réclame.
 ********************************************************/
const junction = computed(() => ensoSectionJunction(props.after, props.surface))
const maskVars = computed(() => ensoSectionMaskVars(junction.value))
const classes = computed(() => [
    `enso-section--${props.surface}`,
    `enso-section--${junction.value}`,
    { 'enso-section--continued': junction.value === ENSO_SECTION_JUNCTION.NONE && props.after !== undefined }
])

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.enso-section {
    --enso-section---bg: var(--origam-color__surface---default);
    --enso-section---padding-start: 56px;
    --enso-section---padding-end: 72px;

    position: relative;
    overflow-x: clip;
    padding-block: var(--enso-section---padding-start) var(--enso-section---padding-end);
    background-color: var(--enso-section---bg);

    // Le contenu passe AU-DESSUS des lavis (z-index 2 > 1) : le lavis de la bande suivante monte sous le texte de celle-ci, jamais dessus.
    :slotted(*) {
        position: relative;
        z-index: 2;
    }

    // Le conteneur de page garde la largeur de la maquette (1200 px, gouttière comprise), comme sous `.home`.
    :slotted(.origam-container) {
        --site-gutter: var(--home-gutter);
        --origam-container---max-width: calc(var(--home-container-max) + 2 * var(--site-gutter));
    }

    &--overlay {
        --enso-section---bg: var(--origam-color__surface---overlay);
    }

    // Clair : sunken ; sombre : overlay (cf. bloc non scoped).
    &--sunken {
        --enso-section---bg: var(--origam-color__surface---sunken);
    }

    // Même fond que la bande d'avant : rien, l'espace suffit (le bas de l'une + le haut de l'autre).
    &--continued {
        --enso-section---padding-start: 0px;
    }

    &::before,
    &::after {
        content: none;
        position: absolute;
        z-index: 1;
        pointer-events: none;
        background-color: var(--enso-section---bg);
    }

    // T1 : lavis montant, trois efflorescences inégales qui finissent pleines.
    &--wash::before {
        content: '';
        inset-inline: 0;
        inset-block-start: -200px;
        block-size: 201px;
        background:
            radial-gradient(ellipse 34% 75% at 14% 100%, var(--enso-section---bg) 35%, transparent 72%),
            radial-gradient(ellipse 44% 95% at 62% 100%, var(--enso-section---bg) 30%, transparent 75%),
            radial-gradient(ellipse 26% 60% at 93% 100%, var(--enso-section---bg) 35%, transparent 72%),
            linear-gradient(to bottom, transparent 20%, var(--enso-section---bg));
    }

    // Sous l'en-tête : même lavis, plus court. L'en-tête a `z-index: 2` : le lavis (1) passe SOUS son texte et son décor, il ne les recouvre jamais.
    &--header::before {
        content: '';
        inset-inline: 0;
        inset-block-start: -100px;
        block-size: 101px;
        background:
            radial-gradient(ellipse 34% 75% at 14% 100%, var(--enso-section---bg) 35%, transparent 72%),
            radial-gradient(ellipse 44% 95% at 62% 100%, var(--enso-section---bg) 30%, transparent 75%),
            radial-gradient(ellipse 26% 60% at 93% 100%, var(--enso-section---bg) 35%, transparent 72%),
            linear-gradient(to bottom, transparent 20%, var(--enso-section---bg));
    }

    // T2 : retour vers default, bord de pinceau sec qui mord vers le haut (bas plein à 50 %).
    &--edge::before {
        content: '';
        inset-inline: -4%;
        inset-block-start: -70px;
        block-size: 140px;
        mask: var(--enso-section-mask-edge) 0 0 / 100% 100% no-repeat, linear-gradient(#000 0 0) 0 100% / 100% 50% no-repeat;
    }

    // T3 : vers sunken, deux passes de pinceau, la première translucide, la seconde pleine.
    &--double::before,
    &--double::after {
        content: '';
        inset-inline: -6%;
    }

    &--double::before {
        inset-block-start: -96px;
        block-size: 130px;
        opacity: 0.5;
        transform: scaleX(-1);
        mask: var(--enso-section-mask-first) 0 0 / 100% 100% no-repeat, linear-gradient(#000 0 0) 0 100% / 100% 40% no-repeat;
    }

    &--double::after {
        inset-block-start: -56px;
        block-size: 112px;
        mask: var(--enso-section-mask-second) 0 0 / 100% 100% no-repeat, linear-gradient(#000 0 0) 0 100% / 100% 50% no-repeat;
    }
}

@media (max-width: 860px) {
    .enso-section--header::before {
        inset-block-start: -60px;
        block-size: 61px;
    }
}

@media (max-width: 768px) {
    .enso-section {
        --enso-section---padding-start: 40px;
        --enso-section---padding-end: 56px;

        &--wash::before {
            inset-block-start: -140px;
            block-size: 141px;
        }

        &--edge::before {
            inset-block-start: -44px;
            block-size: 88px;
        }

        &--double::before {
            inset-block-start: -80px;
            block-size: 72px;
        }

        &--double::after {
            inset-block-start: -60px;
            block-size: 36px;
        }
    }
}
</style>

<style>
[data-mode='dark'] .enso-section--sunken {
  --enso-section---bg: var(--origam-color__surface---overlay);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-mode]) .enso-section--sunken {
    --enso-section---bg: var(--origam-color__surface---overlay);
  }
}
</style>

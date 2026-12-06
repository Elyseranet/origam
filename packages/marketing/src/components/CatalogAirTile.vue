<template>
  <div
    class="catalog-air"
    :class="classes"
  >
    <origam-img
      v-for="image in images"
      :key="image.key"
      class="catalog-air__layer"
      :class="image.classes"
      :src="image.src"
      :sizes="image.sizes"
      alt=""
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CATALOG_AIR_TEXTURES } from '~/consts/catalog-air.const'
import type { ICatalogAirTileProps } from '~/interfaces/catalog-air.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Une tuile d'air (#1680) : un décor 2×1 sans contenu, qui aère la mosaïque. Pastel, texture et côté se déduisent du rang
 * (cf. `catalog-air.util.ts`) ; la mosaïque lui pose `aria-hidden` et `inert`. Aucun lien, aucun bouton, `pointer-events: none`.
 * Les calques sont des `origam-img` (`alt=""`, chargement paresseux) ; seul le calque du mode courant est affiché,
 * l'autre est en `display: none`. 
 * shortcut: `OrigamImg` pose un `IntersectionObserver` et un `aria-label=""` par calque et charge d'emblée 14 calques sur 31 malgré le pli (/components), voir #1725 ; à retirer quand le DS est corrigé.
 ********************************************************/
const props = defineProps<ICatalogAirTileProps>()

defineEmits([])

defineSlots<Record<string, never>>()

/*********************************************************
 * Rendu
 ********************************************************/
const classes = computed(() => [
    `catalog-air--t${ props.air.texture + 1 }`,
    `catalog-air--${ props.compact ? props.air.pastelCompact : props.air.pastel }`,
    { 'catalog-air--compact': props.compact }
])

const images = computed(() => (CATALOG_AIR_TEXTURES[props.air.texture] ?? []).flatMap((layer, index) => layer.light === layer.dark
    ? [{ key: `${ index }`, src: layer.light, sizes: `${ layer.width }px`, classes: [`catalog-air__layer--${ index }`] }]
    : [
        { key: `${ index }-light`, src: layer.light, sizes: `${ layer.width }px`, classes: [`catalog-air__layer--${ index }`, 'catalog-air__layer--light'] },
        { key: `${ index }-dark`, src: layer.dark, sizes: `${ layer.width }px`, classes: [`catalog-air__layer--${ index }`, 'catalog-air__layer--dark'] }
    ]))

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
@use '../assets/scss/enso-wash' as wash;

$pastels: sakura, lavande;

.catalog-air {
    --catalog-air---past: var(--origam-color__pastel--sakura---bg);
    --catalog-air---dot: var(--origam-color__pastel--sakura---dot);
    --catalog-air---paper: var(--origam-color__surface---default);

    position: relative;
    overflow: hidden;
    border-radius: var(--catalog-tile---radius);
    pointer-events: none;
    background: radial-gradient(
        120% 140% at 85% 20%,
        var(--catalog-air---past) 0 45%,
        color-mix(in srgb, var(--catalog-air---past) 55%, var(--catalog-air---paper)) 75%,
        var(--catalog-air---paper) 100%
    );

    @each $pastel in $pastels {
        &--#{$pastel} {
            --catalog-air---past: var(--origam-color__pastel--#{$pastel}---bg);
            --catalog-air---dot: var(--origam-color__pastel--#{$pastel}---dot);
        }
    }

    &--compact {
        block-size: 96px;
    }

    &__layer {
        position: absolute;
        max-inline-size: none;
        user-select: none;
        pointer-events: none;

        :deep(img) {
            object-fit: var(--catalog-air---fit, contain);
            object-position: var(--catalog-air---position, center);
        }

        // Un seul calque par mode : l'autre est retiré, donc jamais demandé.
        &--dark {
            display: none;
        }
    }

    // T1 branche : la branche en haut à droite, deux pétales, un trait de pinceau très pâle.
    &--t1 &__layer--0 {
        inset: -8px -4px auto auto;
        inline-size: 48%;
        block-size: 115%;
        --catalog-air---position: right top;
        opacity: var(--catalog-tile__sakura---opacity);
        mask-image: linear-gradient(to right, transparent 0, #000 28%);
    }

    &--t1 &__layer--1 {
        inset: 30% auto auto 22%;
        inline-size: 22px;
        block-size: 22px;
        rotate: -24deg;
        opacity: var(--catalog-air__petal---opacity);
    }

    &--t1 &__layer--2 {
        inset: 58% auto auto 38%;
        inline-size: 16px;
        block-size: 16px;
        rotate: 38deg;
        opacity: var(--catalog-air__petal---opacity);
    }

    &--t1 &__layer--3 {
        inset: auto auto 16% 8%;
        inline-size: 46%;
        block-size: 18%;
        --catalog-air---fit: fill;
        opacity: var(--catalog-air__brush-soft---opacity);
    }

    &--t1#{&}--compact &__layer--0 {
        inline-size: 40%;
    }

    // T2 pétales : une dérive en diagonale, sans branche.
    &--t2 &__layer {
        opacity: var(--catalog-air__petal-drift---opacity);
    }

    &--t2 &__layer--0 { inset: 22% auto auto 18%; inline-size: 22px; block-size: 22px; rotate: -24deg; }
    &--t2 &__layer--1 { inset: 56% auto auto 34%; inline-size: 16px; block-size: 16px; rotate: 38deg; }
    &--t2 &__layer--2 { inset: 30% auto auto 52%; inline-size: 18px; block-size: 18px; rotate: 60deg; }
    &--t2 &__layer--3 { inset: 62% auto auto 66%; inline-size: 26px; block-size: 26px; rotate: -12deg; }
    &--t2 &__layer--4 { inset: 20% auto auto 80%; inline-size: 14px; block-size: 14px; rotate: 110deg; }
    &--t2 &__layer--5 { inset: 52% auto auto 88%; inline-size: 20px; block-size: 20px; rotate: 20deg; }

    &--t2 &__layer--6 {
        inset: auto auto 16% 8%;
        inline-size: 46%;
        block-size: 18%;
        --catalog-air---fit: fill;
        opacity: var(--catalog-air__brush-faint---opacity);
    }

    // T3 cercle : l'enso ouvert, coupé par le bord, comme le sceau de la home.
    &--t3 &__layer--0 {
        inset: -34% -8% auto auto;
        inline-size: 56%;
        block-size: 168%;
        rotate: -14deg;
        opacity: var(--catalog-air__circle---opacity);
    }

    // T4 crête : le paysage du pied de page et un disque de soleil.
    &--t4 &__layer--0 {
        inset: auto 0 -2px 0;
        inline-size: 100%;
        block-size: 62%;
        --catalog-air---fit: cover;
        --catalog-air---position: center bottom;
        opacity: var(--catalog-air__ridge---opacity);
        mask-image: linear-gradient(to top, #000 40%, transparent);
    }

    &--t4 &__layer--1 {
        inset: 14% 16% auto auto;
        inline-size: 46px;
        block-size: 46px;
        opacity: var(--catalog-air__sun---opacity);
    }

    // T5 coucher de soleil : le disque du CTA de la home, posé bas à gauche et coupé par le bord, sous un lavis pastel.
    &--t5 {
        background:
            wash.enso-wash(color-mix(in srgb, var(--catalog-air---dot) 22%, var(--catalog-air---past))),
            var(--catalog-air---past);
    }

    &--t5 &__layer--0 {
        inset: auto auto -34% 10%;
        inline-size: 46%;
        block-size: auto;
        aspect-ratio: 540 / 533;
        opacity: var(--catalog-air__sunset---opacity);
    }

    // Le lavis qui voile le bas du disque : le pastel monte de la ligne d'horizon, le soleil s'y enfonce.
    &--t5::after {
        content: '';
        position: absolute;
        inset: auto 0 0 0;
        block-size: 62%;
        background: linear-gradient(to top, var(--catalog-air---past) 8%, color-mix(in srgb, var(--catalog-air---past) 55%, transparent) 55%, transparent);
    }

    &--t5#{&}--compact &__layer--0 {
        inset-block: auto -42px;
        inline-size: 84px;
        block-size: 83px;
    }

    // T6 washi et lavis : le lavis montant d'EnsoSection (un seul dessin), teinté du pastel, sous le grain du papier.
    &--t6 {
        background:
            wash.enso-wash(color-mix(in srgb, var(--catalog-air---dot) 28%, var(--catalog-air---past))),
            var(--catalog-air---past);
    }

    &--t6 &__layer--0 {
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        --catalog-air---fit: none;
        mix-blend-mode: multiply;
        opacity: var(--catalog-air__washi---opacity);
    }
}
</style>

<style>
[data-mode='dark'] .catalog-air .catalog-air__layer--light {
    display: none;
}

[data-mode='dark'] .catalog-air .catalog-air__layer--dark {
    display: block;
}

[data-mode='dark'] .catalog-air--t6 .catalog-air__layer--0 {
    mix-blend-mode: screen;
}

@media (prefers-color-scheme: dark) {
    :root:not([data-mode]) .catalog-air .catalog-air__layer--light {
        display: none;
    }

    :root:not([data-mode]) .catalog-air .catalog-air__layer--dark {
        display: block;
    }
}
</style>

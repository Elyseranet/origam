<template>
  <origam-card
    tag="article"
    class="catalog-tile"
    :class="tileClasses"
    rounded="var(--catalog-tile---radius)"
    elevation="none"
    border
    :border-color="borderColor"
    :bg-color="backgroundColor"
    flat
    :data-cy="dataCy"
    :data-tile="`${tile.cols}x${tile.rows}`"
    :data-shape="shape"
    :data-featured="tile.featured || undefined"
  >
    <catalog-air-tile
      v-if="tile.featured"
      class="catalog-tile__featured"
      :air="featuredAir"
      :compact="false"
      aria-hidden="true"
    />

    <span
      v-if="hasPlate"
      class="catalog-tile__plate"
      :class="{ 'catalog-tile__plate--users': hasSeveralImages, 'catalog-tile__plate--live': hasPreview }"
      aria-hidden="true"
    >
      <slot
        name="preview"
        :tile="tile"
      >
        <i
          v-for="icon in plateIcons"
          :key="icon"
          :class="['og', icon, 'catalog-tile__icon']"
        />
      </slot>
    </span>

    <div class="catalog-tile__body">
      <p
        v-if="showEyebrow"
        class="catalog-tile__eyebrow"
      >
        <i
          class="catalog-tile__dot"
          aria-hidden="true"
        />
        <span class="catalog-tile__eyebrow-text">{{ tile.categoryLabel }}</span>
      </p>

      <span
        v-if="tile.nature"
        class="catalog-tile__nature"
      >{{ tile.nature }}</span>

      <origam-title
        tag="h3"
        class="catalog-tile__name"
        :class="{ 'catalog-tile__name--code': isApi }"
      >
        <origam-btn
          v-if="tile.to"
          :to="href"
          variant="text"
          :ripple="false"
          class="catalog-tile__link"
          :data-cy="`${dataCy}-link`"
        >
          {{ tile.name }}
        </origam-btn>
        <template v-else>
          {{ tile.name }}
        </template>
      </origam-title>

      <p
        class="catalog-tile__desc"
        :class="{ 'catalog-tile__desc--none': !tile.description }"
      >
        {{ description }}
      </p>

      <p
        v-if="hasLine"
        class="catalog-tile__line"
      >
        <b>{{ lineLabel }}</b> · {{ lineItems }}
      </p>

      <ul
        v-if="showTags"
        class="catalog-tile__tags"
        :aria-label="tagsLabel"
      >
        <li
          v-for="tag in tags"
          :key="`${tag.facet}:${tag.key}`"
        >
          <origam-chip
            link
            pill
            size="small"
            class="catalog-tile__tag"
            :border="false"
            :color="tagColor(tag)"
            :bg-color="tagBackground(tag)"
            :aria-pressed="isActive(tag)"
            :data-cy="`${dataCy}-tag-${tag.key}`"
            @click="handleTag(tag)"
          >
            {{ tag.label }}
          </origam-chip>
        </li>
      </ul>
    </div>
  </origam-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CATALOG_TILE_FALLBACKS } from '~/consts/catalog-index.const'
import { CATALOG_API_KINDS, CATALOG_TILE_MAX_TAGS } from '~/consts/catalog-mosaic.const'
import { CATALOG_FEATURED_AIR } from '~/consts/catalog-tile.const'
import { useLocaleHref } from '~/composables/useLocaleHref'
import { useT } from '~/composables/useT'
import type { ICatalogFilterTag, ICatalogTile, ICatalogTileEmits, ICatalogTileProps } from '~/interfaces/catalog-index.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Une carte de la mosaïque, en trois formats : carré (texte seul), horizontal (planche à gauche) et vertical
 * (planche en haut). Une carte n'a qu'UNE cible de
 * navigation, son nom, étendue à toute la carte par un pseudo-élément ; les tags sont des boutons posés
 * au-dessus (un bouton ne peut pas vivre dans un lien). Aucun aperçu de composant ici : ils restent sur la fiche.
 *
 * Une tuile sans destination (`tile.to` vide : les forces de /why-origam, les modèles de /wireframe) n'a pas de lien : rien
 * ne se soulève ni ne s'étend au survol et son texte n'est pas tronqué. `tile.featured` : mise en avant, pastel et cerisier.
 ********************************************************/
const props = defineProps<ICatalogTileProps>()

const emits = defineEmits<ICatalogTileEmits>()

// `preview` remplace l'aquarelle de la planche par un aperçu vivant (#1648) ; `tile.to` vide : tuile sans destination, son nom n'est pas un lien.
const slots = defineSlots<{ preview?: (props: { tile: ICatalogTile }) => unknown }>()

/*********************************************************
 * Format
 ********************************************************/
const { t, tn } = useT()
const { localeHref } = useLocaleHref()

// Pas de ripple sur le lien du nom : à l'appui il pose `position: relative` en inline et son ::after n'étend plus le lien à toute la carte.
const href = computed(() => localeHref(props.tile.to))
const isApi = computed(() => CATALOG_API_KINDS.includes(props.kind) || props.kind === 'directive')
const isHorizontal = computed(() => props.tile.cols === 2)
const isVertical = computed(() => props.tile.rows === 2)
const shape = computed(() => (isHorizontal.value ? 'horizontal' : isVertical.value ? 'vertical' : 'square'))
const hasPlate = computed(() => isHorizontal.value || isVertical.value)

// Liste API : la planche montre les aquarelles des composants qui emploient l'entrée (plusieurs : une planche, un seul : le sien) ;
// sans composant lié, l'icône de sa catégorie (déjà dans `tile.icon`).
const plateIcons = computed(() => (isApi.value && props.tile.usedByIcons.length > 0 ? props.tile.usedByIcons : [props.tile.icon]))
const featuredAir = CATALOG_FEATURED_AIR
const hasPreview = computed(() => slots.preview !== undefined)
const isPlain = computed(() => !props.tile.to)
const hasSeveralImages = computed(() => plateIcons.value.length > 1)

const tileClasses = computed(() => [
    `catalog-tile--${ shape.value }`,
    `catalog-tile--pastel-${ props.tile.pastel }`,
    { 'catalog-tile--api': isApi.value, 'catalog-tile--compact': props.compact, 'catalog-tile--plain': isPlain.value }
])

const backgroundColor = 'var(--origam-color__surface---raised)'
// Sans `flat`, OrigamCard assombrit son fond de 20 % au survol (`color-mix(…, black 20%)`) : c'est le voile gris de la carte entière.
// `flat` coupe cet état de survol (mesuré : le fond reste rgb(255,250,247)). La prop `hover` pouvait fixer le fond, mais un objet de survol par
// carte coûtait ~1 s de rendu sur les 1 010 cartes de /interfaces. La bordure passe par une variable que le CSS rebascule au survol ET
// au focus clavier d'un enfant (que l'état de souris de `hover` ne couvre pas) : même rendu pour les deux.
const borderColor = 'var(--catalog-tile---border)'

/*********************************************************
 * Contenu
 ********************************************************/
const description = computed(() => props.tile.description ?? t('catalog_index.not_documented', 'Not documented yet'))
const showEyebrow = computed(() => !isApi.value && props.tile.categoryLabel !== '')

const tags = computed(() => props.tile.tags.slice(0, CATALOG_TILE_MAX_TAGS))
const showTags = computed(() => tags.value.length > 0)

/*********************************************************
 * Ligne mono
 *
 * @description
 * Une seule ligne, tronquée par des points de suspension : la famille (horizontal), les variantes (vertical),
 * les valeurs documentées (carré d'une liste API) ou les composants qui l'emploient (horizontal d'une liste API).
 ********************************************************/
const line = computed(() => {
    if (props.tile.line) return props.tile.line

    if (isApi.value) {
        return isHorizontal.value && props.tile.usedBy.length > 0
            ? { label: tn('catalog_index.used_by_label', props.tile.usedByCount, CATALOG_TILE_FALLBACKS.usedBy), items: props.tile.usedBy.map(user => user.name).join(', ') }
            : { label: tn('catalog_index.values_label', props.tile.valuesCount, CATALOG_TILE_FALLBACKS.values), items: props.tile.values.join(' | ') }
    }

    if (isHorizontal.value) return { label: tn('catalog_index.family_label', props.tile.family.length, CATALOG_TILE_FALLBACKS.family), items: props.tile.family.join(', ') }
    if (isVertical.value) return { label: tn('catalog_index.variants_label', props.tile.variantsCount, CATALOG_TILE_FALLBACKS.variants), items: props.tile.variants.join(', ') }

    return { label: '', items: '' }
})

const lineLabel = computed(() => line.value.label)
const lineItems = computed(() => line.value.items)
const hasLine = computed(() => line.value.items !== '')

/*********************************************************
 * Tags
 ********************************************************/
const tagsLabel = computed(() => t('catalog_index.tags_label', 'Filter by tag'))

const isActive = (tag: ICatalogFilterTag) => props.activeTags.includes(tag.key)

// Le tag actif prend l'action primaire, les autres la teinte de la maquette ; les deux passent par des tokens.
const tagColor = (tag: ICatalogFilterTag) => (isActive(tag) ? 'var(--origam-color__action--primary---fg)' : 'var(--catalog-tile__tag---color)')
const tagBackground = (tag: ICatalogFilterTag) => (isActive(tag) ? 'var(--origam-color__action--primary---bg)' : 'var(--catalog-tile__tag---background-color)')

const handleTag = (tag: ICatalogFilterTag) => {
    emits('tag', tag)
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
$pastels: sakura, lavande, ciel, abricot, matcha;

.catalog-tile {
    --catalog-tile---dot: var(--origam-color__action--primary---bg);
    --catalog-tile---border: var(--catalog-tile__border---color);
    --catalog-tile---icon: 112px;
    --catalog-tile---users-icon: 52px;

    --origam-card---display: block;
    --origam-card__content---display: grid;

    position: relative;
    block-size: 100%;
    min-block-size: 0;
    padding: 0;
    overflow: hidden;
    transition: border-color var(--origam-motion__duration---medium) var(--origam-motion__easing---standard);

    @each $pastel in $pastels {
        &--pastel-#{$pastel} {
            --catalog-tile---dot: var(--origam-color__pastel--#{$pastel}---dot);
        }
    }

    :deep(.origam-card__content) {
        position: relative;
        z-index: 1;
        block-size: 100%;
        min-inline-size: 0;
        min-block-size: 0;
    }

    &[data-featured] {
        --catalog-tile__sakura---opacity: 0.3;
    }

    & &__featured {
        position: absolute;
        inset: 0;
        z-index: -1;
        block-size: 100%;
        border-radius: 0;
    }

    &--api {
        --catalog-tile---dot: var(--origam-color__pastel--lavande---dot);
    }

    // Survol et focus clavier : même rendu, sans voile ni déplacement ; le fond ne change pas. Le focus ajoute l'anneau primaire.
    &:has(.catalog-tile__link:focus-visible) {
        outline: 2px solid var(--origam-color__action--primary---bg);
        outline-offset: 2px;
    }

    &:where(:not(.catalog-tile--plain)):is(:hover, :has(.catalog-tile__link:focus-visible)) {
        --catalog-tile---border: var(--catalog-tile---dot);

        .catalog-tile__link :deep(.origam-btn__content) {
            background-size: 100% 2px;
        }

        // La flèche n'existe qu'au survol et au focus : un pseudo-élément posé au repos sur chacune des 1 010 cartes de /interfaces
        // coûtait 3,5 s au retour à la liste complète (CPU 4× plus lent). Elle entre par un fondu, coupé sous reduced-motion.
        .catalog-tile__name::after {
            content: '\2192';
            flex: none;
            font-size: 15px;
            line-height: 1;
            color: var(--catalog-tile---dot);
            pointer-events: none;
            animation: catalog-tile-arrow-in var(--origam-motion__duration---slow) var(--origam-motion__easing---decelerate) both;
        }

        .catalog-tile__icon {
            transform: scale(1.07) rotate(-2deg);
        }
    }

    &--plain &__desc {
        display: block;
        -webkit-line-clamp: unset;
        line-clamp: unset;
    }

    &--horizontal :deep(.origam-card__content) {
        grid-template-columns: 42% 1fr;
    }

    &--vertical :deep(.origam-card__content) {
        grid-template-rows: 47% 1fr;
    }

    &__plate {
        position: relative;
        display: grid;
        place-items: center;
        margin: 10px;
        overflow: hidden;
        border-radius: 10px;
        background: radial-gradient(circle at 50% 42%, var(--origam-color__plate---a) 0 30%, var(--origam-color__plate---b) 62%, var(--origam-color__plate---c) 100%);
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--origam-color__plate---c) 60%, transparent);

        &::after {
            content: '';
            position: absolute;
            inset: auto 14% 14%;
            block-size: 22%;
            background: image-set(url('/brand/enso/shared/brush-violet-480.avif') 1x, url('/brand/enso/shared/brush-violet-960.avif') 2x) center / 100% 100% no-repeat;
            opacity: 0.22;
        }

        &--live {
            padding: 8px;
            background: var(--origam-color__surface---sunken);
            box-shadow: inset 0 0 0 1px var(--origam-color__border---default);

            &::after {
                display: none;
            }

            > :deep(*) {
                position: relative;
                z-index: 1;
            }
        }

        &--users {
            grid-template-columns: repeat(2, auto);
            gap: 4px 10px;
            align-content: center;
            justify-content: center;

            &::after {
                display: none;
            }
        }
    }

    &--horizontal &__plate {
        margin: 10px 0 10px 10px;
    }

    &--vertical &__plate {
        margin: 10px 10px 0;
    }

    &__icon {
        --og-size: var(--catalog-tile---icon);

        position: relative;
        z-index: 1;
        transition: transform var(--origam-motion__duration---xslow) var(--origam-motion__easing---decelerate);
    }

    &__plate--users &__icon {
        --og-size: var(--catalog-tile---users-icon);
    }

    &__body {
        display: flex;
        flex-direction: column;
        gap: 7px;
        min-block-size: 0;
        min-inline-size: 0;
        padding: 18px;

        > * {
            flex-shrink: 0;
        }
    }

    &--square &__body {
        block-size: 100%;
    }

    &--horizontal &__body {
        padding: 18px 18px 16px 16px;
    }

    &--vertical &__body {
        padding: 14px 16px 16px;
    }

    &__eyebrow {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0;
        overflow: hidden;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        white-space: nowrap;
        color: var(--origam-color__text---source);
    }

    &__eyebrow-text {
        overflow: hidden;
        text-overflow: ellipsis;
    }

    &__dot {
        flex: none;
        inline-size: 8px;
        block-size: 8px;
        border-radius: 50%;
        background: var(--catalog-tile---dot);
    }

    &__nature {
        align-self: flex-start;
        padding: 4px 7px;
        border: 1px solid color-mix(in srgb, var(--origam-color__action--primary---bg) 40%, transparent);
        border-radius: 999px;
        font: 500 11px/1 var(--origam-font__family---mono, ui-monospace, Menlo, monospace);
        color: var(--origam-color__action--primary---fgSubtle);
    }

    &__name {
        --origam-title---font-size: 17px;
        --origam-title---font-weight: 600;
        --origam-title---letter-spacing: normal;
        --origam-title---line-height: 1.25;

        display: flex;
        align-items: center;
        gap: 6px;
        margin: 0;
        color: var(--origam-color__text---primary);

        &--code {
            --origam-title---font-size: 15px;

            font-family: var(--origam-font__family---mono, ui-monospace, Menlo, monospace);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
    }

    &--horizontal &__name {
        --origam-title---font-size: 19px;
    }

    &__link {
        --origam-btn---color: inherit;
        --origam-btn---padding-sm: 0px;
        --origam-btn---height-sm: 0px;
        --origam-btn---min-width: 0;

        // shortcut: le voile du bouton-lien étiré couvrirait toute la carte, on le coupe par la variable (pas de prop), remplacer par la prop de #1736 / le mode « carte entièrement cliquable » de #1735
        --origam-btn---overlay-opacity-hover: 0;

        position: static;
        font-size: inherit;
        font-weight: inherit;
        line-height: inherit;
        justify-content: flex-start;
        min-inline-size: 0;
        max-inline-size: 100%;
        font-family: inherit;
        letter-spacing: inherit;
        text-transform: none;
        white-space: inherit;
        text-overflow: inherit;
        overflow: hidden;

        // Un conteneur flex ne pose pas de points de suspension sur son texte : le nom long (API) se tronque dans un bloc.
        &,
        :deep(.origam-btn__loader),
        :deep(.origam-btn__content) {
            display: block;
        }

        // Le trait d'encre se déroule sous le nom, dans la couleur du pastel.
        :deep(.origam-btn__content) {
            inline-size: fit-content;
            max-inline-size: 100%;
            overflow: hidden;
            text-overflow: ellipsis;
            padding-block-end: 1px;
            background: linear-gradient(var(--catalog-tile---dot), var(--catalog-tile---dot)) 0 100% / 0 2px no-repeat;
            transition: background-size var(--origam-motion__duration---slow) var(--origam-motion__easing---decelerate);
        }

        &::after {
            content: '';
            position: absolute;
            inset: 0;
            z-index: 1;
            border-radius: 14px;
        }
    }

    &__desc {
        display: -webkit-box;
        margin: 0;
        overflow: hidden;
        font-size: 13.5px;
        line-height: 1.5;
        color: var(--origam-color__text---source);
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 3;
        line-clamp: 3;

        &--none {
            font-style: italic;
        }
    }

    &--horizontal &__desc,
    &--vertical &__desc,
    &--api &__desc {
        -webkit-line-clamp: 2;
        line-clamp: 2;
    }

    &__line {
        margin: 0;
        overflow: hidden;
        font: 500 11px/1.4 var(--origam-font__family---mono, ui-monospace, Menlo, monospace);
        text-overflow: ellipsis;
        white-space: nowrap;
        color: var(--origam-color__text---source);

        b {
            font-weight: 600;
            color: var(--origam-color__text---primary);
        }
    }

    &__tags {
        position: relative;
        z-index: 2;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin: auto 0 0;
        padding: 0;
        list-style: none;
    }

    &__tag {
        --origam-chip---height-sm: 26px;
    }

    &--compact {
        --catalog-tile---users-icon: 44px;

        &.catalog-tile--horizontal {
            --catalog-tile---icon: 84px;

            min-block-size: 176px;

            :deep(.origam-card__content) {
                grid-template-columns: 118px 1fr;
            }
        }

        &.catalog-tile--vertical {
            --catalog-tile---icon: 96px;

            :deep(.origam-card__content) {
                grid-template-rows: 150px auto;
            }
        }

        &.catalog-tile--square .catalog-tile__desc {
            -webkit-line-clamp: 2;
            line-clamp: 2;
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .catalog-tile,
    .catalog-tile__icon,
    .catalog-tile__link :deep(.origam-btn__content) {
        transition: none;
    }

    .catalog-tile:is(:hover, :has(.catalog-tile__link:focus-visible)) .catalog-tile__name::after {
        animation: none;
    }
}

@keyframes catalog-tile-arrow-in {
    from {
        opacity: 0;
        translate: -6px 0;
    }
}
</style>

<template>
  <origam-card
    tag="article"
    class="catalog-tile"
    :class="tileClasses"
    rounded="lg"
    elevation="none"
    border
    :border-color="borderColor"
    :bg-color="backgroundColor"
    :data-cy="dataCy"
    :data-tile="`${tile.cols}x${tile.rows}`"
    :data-shape="shape"
    :data-highlight="tile.highlight || undefined"
  >
    <span
      v-if="hasPlate"
      class="catalog-tile__plate"
      :class="{ 'catalog-tile__plate--users': hasUsers }"
      aria-hidden="true"
    >
      <i
        v-for="icon in plateIcons"
        :key="icon"
        :class="['og', icon, 'catalog-tile__icon']"
      />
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
        <span
          v-if="tile.highlight"
          class="catalog-tile__sr"
        >, {{ highlightedLabel }}</span>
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
          :to="href"
          variant="text"
          :ripple="false"
          class="catalog-tile__link"
          :data-cy="`${dataCy}-link`"
        >
          {{ tile.name }}
        </origam-btn>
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
            size="x-small"
            :aria-pressed="isActive(tag)"
            :class="{ 'catalog-tile__tag--on': isActive(tag) }"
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
import { useLocaleHref } from '~/composables/useLocaleHref'
import { useT } from '~/composables/useT'
import type { ICatalogFilterTag, ICatalogTileEmits, ICatalogTileProps } from '~/interfaces/catalog-index.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Une carte de la mosaïque, en trois formats : carré (texte seul), horizontal (planche à gauche) et vertical
 * (planche en haut). La mise en avant est une variante de l'horizontale. Une carte n'a qu'UNE cible de
 * navigation, son nom, étendue à toute la carte par un pseudo-élément ; les tags sont des boutons posés
 * au-dessus (un bouton ne peut pas vivre dans un lien). Aucun aperçu de composant ici : ils restent sur la fiche.
 ********************************************************/
const props = defineProps<ICatalogTileProps>()

const emits = defineEmits<ICatalogTileEmits>()

defineSlots<Record<string, never>>()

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
const hasUsers = computed(() => isApi.value && isHorizontal.value && props.tile.usedByIcons.length > 0)
const plateIcons = computed(() => (hasUsers.value ? props.tile.usedByIcons : [props.tile.icon]))

const tileClasses = computed(() => [
    `catalog-tile--${ shape.value }`,
    `catalog-tile--pastel-${ props.tile.pastel }`,
    { 'catalog-tile--api': isApi.value, 'catalog-tile--compact': props.compact, 'catalog-tile--highlight': props.tile.highlight }
])

const backgroundColor = computed(() => (props.tile.highlight ? `var(--origam-color__pastel--${ props.tile.pastel }---bg)` : 'var(--origam-color__surface---raised)'))
const borderColor = computed(() => (props.tile.highlight ? `var(--origam-color__pastel--${ props.tile.pastel }---border)` : 'var(--origam-color__border---subtle)'))

/*********************************************************
 * Contenu
 ********************************************************/
const description = computed(() => props.tile.description ?? t('catalog_index.not_documented', 'Not documented yet'))
const showEyebrow = computed(() => !isApi.value && props.tile.categoryLabel !== '')
const highlightedLabel = computed(() => t('catalog_index.highlighted_label', 'featured'))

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
    if (isApi.value) {
        return isHorizontal.value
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
    --catalog-tile---icon: 112px;
    --catalog-tile---users-icon: 52px;

    --origam-card---display: block;
    --origam-card__content---display: grid;

    position: relative;
    block-size: 100%;
    min-block-size: 0;
    padding: 0;
    overflow: hidden;
    transition: border-color 0.15s ease, transform 0.15s ease;

    @each $pastel in $pastels {
        &--pastel-#{$pastel} {
            --catalog-tile---dot: var(--origam-color__pastel--#{$pastel}---dot);
        }
    }

    :deep(.origam-card__content) {
        block-size: 100%;
        min-inline-size: 0;
        min-block-size: 0;
    }

    &--api {
        --catalog-tile---dot: var(--origam-color__pastel--lavande---dot);
    }

    &:hover,
    &:has(:focus-visible) {
        --origam-card---border-color: var(--origam-color__action--primary---bg);

        border-color: var(--origam-color__action--primary---bg);
        transform: translateY(-2px);
    }

    &:has(.catalog-tile__link:focus-visible) {
        outline: 2px solid var(--origam-color__action--primary---bg);
        outline-offset: 2px;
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

    &--highlight &__eyebrow-text {
        color: var(--origam-color__text---primary);
    }

    &__dot {
        flex: none;
        inline-size: 8px;
        block-size: 8px;
        border-radius: 50%;
        background: var(--catalog-tile---dot);
    }

    &__sr {
        position: absolute;
        inline-size: 1px;
        block-size: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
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

    &--highlight &__name {
        --origam-title---font-size: 21px;
    }

    &__link {
        --origam-btn---color: inherit;
        --origam-btn---padding-sm: 0px;
        --origam-btn---height-sm: 0px;
        --origam-btn---min-width: 0;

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

        :deep(.origam-btn__content) {
            overflow: hidden;
            text-overflow: ellipsis;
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

    &__tag--on {
        --origam-chip---background-color: var(--origam-color__action--primary---bg);
        --origam-chip---color: var(--origam-color__action--primary---fg);
    }

    &--highlight {
        --catalog-tile---icon: 124px;

        &::before {
            content: '';
            position: absolute;
            inset-block-start: -12px;
            inset-inline-start: -14px;
            z-index: 3;
            inline-size: 150px;
            block-size: 110px;
            background: image-set(url('/brand/enso/shared/sakura-corner-220.avif') 1x, url('/brand/enso/shared/sakura-corner-440.avif') 2x) left top / contain no-repeat;
            opacity: var(--catalog-tile__sakura---opacity);
            pointer-events: none;
            transform: scaleX(-1);
        }
    }

    &--highlight &__plate {
        background: radial-gradient(circle at 50% 42%, var(--origam-color__plate---a) 0 34%, var(--origam-color__plate---b) 70%, color-mix(in srgb, var(--catalog-tile---dot) 30%, var(--origam-color__plate---b)) 100%);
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

        &.catalog-tile--highlight::before {
            inline-size: 96px;
            block-size: 70px;
        }

        &.catalog-tile--square .catalog-tile__desc {
            -webkit-line-clamp: 2;
            line-clamp: 2;
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .catalog-tile {
        transition: none;

        &:hover,
        &:has(:focus-visible) {
            transform: none;
        }
    }
}
</style>

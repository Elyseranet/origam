<template>
  <origam-card
    tag="article"
    class="catalog-tile"
    :class="tileClasses"
    rounded="lg"
    elevation="none"
    border
    border-color="var(--origam-color__border---subtle)"
    bg-color="var(--origam-color__surface---raised)"
    :data-cy="dataCy"
    :data-tile="`${tile.cols}x${tile.rows}`"
  >
    <span
      v-if="hasArt"
      class="catalog-tile__art"
      aria-hidden="true"
    >
      <i :class="['og', tile.icon, 'catalog-tile__icon']" />
    </span>

    <div class="catalog-tile__body">
      <div class="catalog-tile__head">
        <i
          v-if="showIcon"
          :class="['og', tile.icon, 'catalog-tile__icon']"
          aria-hidden="true"
        />

        <div class="catalog-tile__title">
          <span
            v-if="tile.nature && isWide"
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
        </div>
      </div>

      <p
        class="catalog-tile__desc"
        :class="{ 'catalog-tile__desc--none': !tile.description }"
      >
        {{ description }}
      </p>

      <catalog-tile-preview
        v-if="showPreview"
        :slug="tile.slug"
        :variants="tile.previews"
      />

      <p
        v-if="showPreview"
        class="catalog-tile__label"
      >
        {{ previewLabel }}
      </p>

      <ul
        v-if="showValues"
        class="catalog-tile__values"
        :aria-label="valuesLabel"
      >
        <li
          v-for="value in tile.values"
          :key="value"
        >
          <code>{{ value }}</code>
        </li>
      </ul>

      <p
        v-if="showUsedBy"
        class="catalog-tile__label"
      >
        {{ usedByLabel }}
      </p>

      <ul
        v-if="showUsedBy && !compact"
        class="catalog-tile__used"
        :aria-label="usedByLabel"
      >
        <li
          v-for="user in tile.usedBy"
          :key="user.slug"
          class="catalog-tile__used-item"
        >
          <i
            :class="['og', user.icon, 'catalog-tile__used-icon']"
            aria-hidden="true"
          />
          <span class="catalog-tile__label">{{ user.name }}</span>
        </li>
      </ul>

      <ul
        v-if="showFamily"
        class="catalog-tile__family"
        :aria-label="familyLabel"
      >
        <li
          v-for="member in tile.family"
          :key="member"
        >
          {{ member }}
        </li>
      </ul>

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
 * Une tuile de la mosaïque. Sa taille (`cols` × `rows`) n'est jamais décorative : la largeur sert la
 * famille (ou les composants qui l'emploient), la hauteur sert les aperçus (ou les valeurs). Une tuile
 * n'a qu'UNE cible de navigation, son nom, étendue à toute la tuile par un pseudo-élément ; les tags
 * sont des boutons posés au-dessus (un bouton ne peut pas vivre dans un lien). À une colonne (`compact`)
 * la taille se traduit en richesse du contenu.
 ********************************************************/
const props = defineProps<ICatalogTileProps>()

const emits = defineEmits<ICatalogTileEmits>()

defineSlots<Record<string, never>>()

/*********************************************************
 * Contenu
 ********************************************************/
const { t, tn } = useT()
const { localeHref } = useLocaleHref()

// Pas de ripple sur le lien du nom : à l'appui il pose `position: relative` en inline et son ::after n'étend plus le lien à toute la tuile.
const href = computed(() => localeHref(props.tile.to))
const isApi = computed(() => CATALOG_API_KINDS.includes(props.kind) || props.kind === 'directive')
const isWide = computed(() => props.tile.cols === 2)
const isTall = computed(() => props.tile.rows === 2)
const isTiny = computed(() => !isWide.value && !isTall.value)

const description = computed(() => props.tile.description ?? t('catalog_index.not_documented', 'Not documented yet'))

const showIcon = computed(() => !hasArt.value && !(isApi.value && isWide.value))
const hasArt = computed(() => isWide.value && !isTall.value && !isApi.value && !props.compact)
const showPreview = computed(() => isTall.value && props.tile.previews.length > 0)
const showValues = computed(() => isTall.value && isApi.value && props.tile.values.length > 0 && !(props.compact && isTiny.value))
const showUsedBy = computed(() => isWide.value && isApi.value && props.tile.usedByCount > 0)
const showFamily = computed(() => isWide.value && !isApi.value && props.tile.family.length > 0)
const tags = computed(() => props.tile.tags.slice(0, CATALOG_TILE_MAX_TAGS))
const showTags = computed(() => tags.value.length > 0 && !(props.compact && isTiny.value))

const tileClasses = computed(() => [
    `catalog-tile--c${ props.tile.cols }`,
    `catalog-tile--r${ props.tile.rows }`,
    { 'catalog-tile--api': isApi.value, 'catalog-tile--compact': props.compact }
])

/*********************************************************
 * Libellés
 ********************************************************/
const previewLabel = computed(() => t('catalog_index.previews_label', 'variants: {labels}', { labels: props.tile.previews.map(variant => variant.label).join(' · ') }))
const valuesLabel = computed(() => tn('catalog_index.values_label', props.tile.valuesCount, CATALOG_TILE_FALLBACKS.values))
const usedByLabel = computed(() => tn('catalog_index.used_by_label', props.tile.usedByCount, CATALOG_TILE_FALLBACKS.usedBy))
const familyLabel = computed(() => tn('catalog_index.family_label', props.tile.family.length, CATALOG_TILE_FALLBACKS.family))
const tagsLabel = computed(() => t('catalog_index.tags_label', 'Filter by tag'))

/*********************************************************
 * Tags
 ********************************************************/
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
.catalog-tile {
    --catalog-tile---pad: 16px;

    --origam-card---display: block;
    --origam-card__content---display: flex;
    --origam-card__content---gap: 18px;

    position: relative;
    block-size: 100%;
    min-block-size: 0;
    padding: var(--catalog-tile---pad);
    overflow: hidden;

    :deep(.origam-card__content) {
        block-size: 100%;
        min-inline-size: 0;
    }
    transition: border-color 0.15s ease, transform 0.15s ease;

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

    &--c2.catalog-tile--r2 {
        --catalog-tile---pad: 20px;

        background: radial-gradient(120% 90% at 85% 0%, color-mix(in srgb, var(--origam-color__action--primary---bg) 16%, var(--origam-color__surface---overlay)), var(--origam-color__surface---overlay) 60%);

        &::before {
            content: '';
            position: absolute;
            inset-block-start: -6px;
            inset-inline-end: -8px;
            inline-size: 150px;
            block-size: 110px;
            background: image-set(url('/brand/enso/shared/sakura-corner-220.avif') 1x, url('/brand/enso/shared/sakura-corner-440.avif') 2x) right top / contain no-repeat;
            opacity: 0.55;
            pointer-events: none;
        }
    }

    &__art {
        display: grid;
        flex: 0 0 132px;
        place-items: center;
        border-radius: 10px;
        background: radial-gradient(90% 80% at 40% 35%, color-mix(in srgb, var(--origam-color__action--primary---bg) 14%, var(--origam-color__surface---raised)), var(--origam-color__surface---sunken));

        .catalog-tile__icon {
            --og-size: 104px;
        }
    }

    &__body {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 8px;
        min-inline-size: 0;

        > * {
            flex-shrink: 0;
        }
    }

    &__head {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    &--c2.catalog-tile--r2 &__head {
        flex-direction: row;
        align-items: center;
        gap: 16px;
    }

    &__icon {
        --og-size: 44px;
    }

    &--r2:not(&--c2) &__icon {
        --og-size: 56px;
    }

    &--c2.catalog-tile--r2 &__icon {
        --og-size: 96px;
    }

    &--api &__icon {
        --og-size: 32px;
    }

    &--api.catalog-tile--r2:not(.catalog-tile--c2) &__icon {
        --og-size: 36px;
    }

    &__title {
        display: grid;
        gap: 4px;
        min-inline-size: 0;
    }

    &__nature {
        align-self: flex-start;
        padding: 4px 7px;
        border: 1px solid color-mix(in srgb, var(--origam-color__action--primary---bg) 40%, transparent);
        border-radius: 999px;
        font: 500 11px/1 var(--origam-font__family---mono, ui-monospace, Menlo, monospace);
        color: var(--origam-color__action--primary---fgSubtle);
        inline-size: fit-content;
    }

    &__name {
        --origam-title---font-size: 16px;
        --origam-title---font-weight: 600;
        --origam-title---letter-spacing: normal;
        --origam-title---line-height: 1.25;

        margin: 0;
        color: var(--origam-color__text---primary);

        &--code {
            --origam-title---font-size: 14.5px;

            font-family: var(--origam-font__family---mono, ui-monospace, Menlo, monospace);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
    }

    &--c2 &__name {
        --origam-title---font-size: 19px;
    }

    &--c2.catalog-tile--r2 &__name {
        --origam-title---font-size: 28px;
        --origam-title---font-weight: 700;
        --origam-title---letter-spacing: -0.01em;
    }

    &--api.catalog-tile--c2 &__name--code {
        --origam-title---font-size: 17px;
    }

    &--api.catalog-tile--c2.catalog-tile--r2 &__name--code {
        --origam-title---font-size: 22px;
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

        &::after {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: 12px;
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
        -webkit-line-clamp: 2;
        line-clamp: 2;

        &--none {
            font-style: italic;
        }
    }

    &--r2:not(&--api) &__desc {
        -webkit-line-clamp: 3;
        line-clamp: 3;
    }

    &--c2.catalog-tile--r2 &__desc {
        font-size: 14.5px;
        -webkit-line-clamp: 2;
        line-clamp: 2;
    }

    &__label {
        margin: 0;
        font: 500 11px/1.3 var(--origam-font__family---mono, ui-monospace, Menlo, monospace);
        color: var(--origam-color__text---source);
    }

    &__values,
    &__family,
    &__used,
    &__tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__values {
        gap: 5px;

        code {
            padding: 5px 7px;
            border-radius: 6px;
            font: 500 11.5px/1 var(--origam-font__family---mono, ui-monospace, Menlo, monospace);
            background: var(--origam-color__action--primary---bgSubtle);
            color: var(--origam-color__text---primary);
        }
    }

    &__family li {
        padding: 6px 8px;
        border-radius: 6px;
        font: 500 11.5px/1 var(--origam-font__family---mono, ui-monospace, Menlo, monospace);
        background: var(--origam-color__action--primary---bgSubtle);
        color: var(--origam-color__text---primary);
    }

    &__used {
        align-items: center;
    }

    &__used-item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }

    &__used-icon {
        --og-size: 40px;

        border-radius: 8px;
        background-color: var(--origam-color__surface---sunken);
    }

    &__tags {
        position: relative;
        z-index: 1;
        margin-block-start: auto;
    }

    &__tag--on {
        --origam-chip---background-color: var(--origam-color__action--primary---bg);
        --origam-chip---color: var(--origam-color__action--primary---fg);
    }

    &--compact {
        &.catalog-tile--c1.catalog-tile--r1 {
            --origam-card__content---flex-direction: column;

            padding: 12px 14px;

            .catalog-tile__head {
                flex-direction: row;
                align-items: center;
                gap: 12px;
            }

            .catalog-tile__desc {
                -webkit-line-clamp: 1;
                line-clamp: 1;
            }
        }

        &.catalog-tile--c2:not(.catalog-tile--r2) {
            --origam-card__content---flex-direction: column;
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

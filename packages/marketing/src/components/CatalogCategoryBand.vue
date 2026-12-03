<template>
  <section
    class="catalog-band"
    :aria-label="bandLabel"
    :data-cy="`${dataCy}-categories`"
  >
    <p class="catalog-band__eyebrow home-eyebrow">
      {{ eyebrow }}
    </p>

    <ul
      v-if="!isFolded"
      class="catalog-band__tiles"
      :aria-label="bandLabel"
    >
      <li
        v-for="category in categories"
        :key="category.key"
        class="catalog-band__item"
      >
        <origam-btn
          class="catalog-band__tile"
          variant="outlined"
          :aria-pressed="isSelected(category.key)"
          :data-cy="`${dataCy}-category-${category.key}`"
          @click="handleToggle(category.key)"
        >
          <span class="catalog-band__tile-in">
            <i :class="['og', category.icon, 'catalog-band__icon']" aria-hidden="true" />
            <b class="catalog-band__label">{{ category.label }}</b>
            <small class="catalog-band__count">{{ countLabel(category.count) }}</small>
          </span>
        </origam-btn>
      </li>
    </ul>

    <div
      v-else
      class="catalog-band__folded"
    >
      <ul class="catalog-band__featured">
        <li
          v-for="category in featured"
          :key="category.key"
        >
          <origam-chip
            link
            pill
            size="small"
            :aria-pressed="isSelected(category.key)"
            :class="{ 'catalog-band__chip--on': isSelected(category.key) }"
            :data-cy="`${dataCy}-category-${category.key}`"
            @click="handleToggle(category.key)"
          >
            {{ category.label }} · {{ countLabel(category.count) }}
          </origam-chip>
        </li>
      </ul>

      <origam-select
        class="catalog-band__all"
        :model-value="selected"
        :items="allItems"
        :label="allLabel"
        multiple
        clearable
        variant="outlined"
        density="compact"
        hide-details
        :data-cy="`${dataCy}-category-all`"
        @update:model-value="handleSelect"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CATALOG_COUNT_FALLBACKS } from '~/consts/catalog-index.const'
import { CATALOG_BAND_FEATURED, CATALOG_BAND_MAX_TILES } from '~/consts/catalog-mosaic.const'
import { useT } from '~/composables/useT'
import type { ICatalogCategoryBandEmits, ICatalogCategoryBandProps } from '~/interfaces/catalog-index.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * La bande des catégories : chaque catégorie est une tuile aquarelle, un bouton à bascule
 * (`aria-pressed`) qui filtre la mosaïque. La sélection multiple combine les catégories en OU. Au-delà
 * de `CATALOG_BAND_MAX_TILES` catégories (111 pour les types), les plus fournies restent en tags et un
 * menu à choix multiple donne les autres.
 ********************************************************/
const props = defineProps<ICatalogCategoryBandProps>()

const emits = defineEmits<ICatalogCategoryBandEmits>()

defineSlots<Record<string, never>>()

/*********************************************************
 * Libellés
 ********************************************************/
const { t, tn } = useT()

const bandLabel = computed(() => t('catalog_index.band_label', 'Filter by category'))
const eyebrow = computed(() => t('catalog_index.band_eyebrow', 'Browse by category'))
const allLabel = computed(() => t('catalog_index.band_all', 'All categories'))

const countLabel = (count: number) => tn(`catalog_index.count.${ props.kind }`, count, CATALOG_COUNT_FALLBACKS[props.kind])

/*********************************************************
 * Repli
 *
 * @description
 * Les plus fournies d'abord ; l'ordre de la base reste celui de la bande dépliée.
 ********************************************************/
const isFolded = computed(() => props.categories.length > CATALOG_BAND_MAX_TILES)
const featured = computed(() => [...props.categories].sort((a, b) => b.count - a.count).slice(0, CATALOG_BAND_FEATURED))
const allItems = computed(() => props.categories.map(category => ({ title: `${ category.label } (${ category.count })`, value: category.key })))

const isSelected = (key: string) => props.selected.includes(key)

/*********************************************************
 * Interactions
 ********************************************************/
const handleToggle = (key: string) => {
    emits('toggle', key)
}

const handleSelect = (keys: string[] | null) => {
    emits('update:selected', keys ?? [])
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
.catalog-band {
    display: grid;
    gap: 14px;

    &__eyebrow {
        margin: 0;
    }

    &__tiles {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 10px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__item {
        display: grid;
    }

    &__tile {
        --origam-btn---padding-sm: 0px;
        --origam-btn---height-sm: 0px;
        --origam-btn---min-width: 0;
        --origam-btn---border-radius: 12px;
        --origam-btn---background-color: var(--origam-color__surface---raised);
        --origam-btn---color: var(--origam-color__text---primary);
        --origam-btn---border-color: var(--origam-color__border---subtle);

        position: relative;
        inline-size: 100%;
        min-block-size: 84px;
        justify-content: flex-start;
        text-transform: none;
        letter-spacing: normal;

        &[aria-pressed='true'] {
            --origam-btn---border-color: var(--origam-color__action--primary---bg);

            box-shadow: inset 0 0 0 1px var(--origam-color__action--primary---bg);

            &::after {
                content: '';
                position: absolute;
                inset-block-start: 8px;
                inset-inline-end: 10px;
                inline-size: 14px;
                block-size: 20px;
                background: image-set(url('/brand/enso/shared/gold-tick-60.avif') 1x, url('/brand/enso/shared/gold-tick-120.avif') 2x) center / contain no-repeat;
                transform: rotate(28deg);
            }
        }
    }

    &__tile-in {
        display: grid;
        justify-items: start;
        gap: 4px;
        inline-size: 100%;
        padding: 12px 12px 10px;
        text-align: start;
    }

    &__icon {
        --og-size: 36px;
    }

    &__label {
        font-size: 13px;
        font-weight: 600;
        line-height: 1.25;
        white-space: normal;
    }

    &__count {
        font-size: 12px;
        font-weight: 400;
        color: var(--origam-color__text---source);
    }

    &__folded {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px 14px;
    }

    &__featured {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__all {
        flex: 0 1 280px;
        inline-size: min(100%, 280px);
    }
}

.catalog-band__chip--on {
    --origam-chip---background-color: var(--origam-color__action--primary---bg);
    --origam-chip---color: var(--origam-color__action--primary---fg);
}

@media (max-width: 1000px) {
    .catalog-band__tiles {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}

@media (max-width: 600px) {
    .catalog-band__tiles {
        display: flex;
        overflow-x: auto;
        gap: 8px;
        padding-block-end: 4px;
        scroll-snap-type: x proximity;
        mask-image: linear-gradient(90deg, #000 85%, transparent);

        > li {
            flex: 0 0 128px;
            scroll-snap-align: start;
        }
    }
}
</style>

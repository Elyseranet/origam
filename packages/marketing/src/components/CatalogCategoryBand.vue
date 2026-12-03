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
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CATALOG_COUNT_FALLBACKS } from '~/consts/catalog-index.const'
import { useT } from '~/composables/useT'
import type { ICatalogCategoryBandEmits, ICatalogCategoryBandProps } from '~/interfaces/catalog-index.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * La bande des catégories : chaque catégorie est une tuile aquarelle, un bouton à bascule
 * (`aria-pressed`) qui filtre la mosaïque. La sélection multiple combine les catégories en OU. Les 8 listes
 * rendent les mêmes tuiles, quel que soit le nombre de catégories.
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

const countLabel = (count: number) => tn(`catalog_index.count.${ props.kind }`, count, CATALOG_COUNT_FALLBACKS[props.kind])

const isSelected = (key: string) => props.selected.includes(key)

/*********************************************************
 * Interactions
 ********************************************************/
const handleToggle = (key: string) => {
    emits('toggle', key)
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

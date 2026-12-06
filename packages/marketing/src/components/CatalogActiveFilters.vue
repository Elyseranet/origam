<template>
  <div
    class="catalog-active"
    :data-cy="`${dataCy}-results`"
  >
    <p
      class="catalog-active__count"
      aria-live="polite"
      aria-atomic="true"
      :data-cy="`${dataCy}-count`"
    >
      {{ resultLabel }}
      <span class="catalog-active__total">{{ totalLabel }}</span>
    </p>

    <ul
      v-if="hasFilters"
      class="catalog-active__tags"
      :aria-label="activeLabel"
    >
      <li
        v-for="filter in filters"
        :key="`${filter.facet}:${filter.key}`"
      >
        <origam-chip
          link
          pill
          size="small"
          class="catalog-active__tag"
          :aria-label="removeLabel(filter)"
          :data-cy="`${dataCy}-active-${filter.key}`"
          @click="handleRemove(filter)"
        >
          {{ filter.label }}

          <origam-icon
            icon="mdi-close"
            :size="14"
            aria-hidden="true"
          />
        </origam-chip>
      </li>

      <li>
        <origam-btn
          variant="text"
          size="small"
          class="catalog-active__clear"
          :data-cy="`${dataCy}-clear`"
          @click="handleClear"
        >
          {{ clearLabel }}
        </origam-btn>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CATALOG_COUNT_FALLBACKS } from '~/consts/catalog-index.const'
import { useT } from '~/composables/useT'
import type { ICatalogActiveFiltersEmits, ICatalogActiveFiltersProps, ICatalogFilterTag } from '~/interfaces/catalog-index.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Le résultat annoncé (`aria-live`) : « 24 composants sur 95 », puis chaque filtre actif en tag plein
 * avec sa croix, et « Tout effacer ». Sans filtre, il ne reste que le compte.
 ********************************************************/
const props = defineProps<ICatalogActiveFiltersProps>()

const emits = defineEmits<ICatalogActiveFiltersEmits>()

defineSlots<Record<string, never>>()

/*********************************************************
 * Libellés
 ********************************************************/
const { t, tn } = useT()

const hasFilters = computed(() => props.filters.length > 0)
const resultLabel = computed(() => tn(`catalog_index.count.${ props.kind }`, props.shown, CATALOG_COUNT_FALLBACKS[props.kind]))
const totalLabel = computed(() => (props.shown === props.total ? '' : t('catalog_index.of_total', 'of {total}', { total: props.total })))
const activeLabel = computed(() => t('catalog_index.active_label', 'Active filters'))
const clearLabel = computed(() => t('catalog_index.clear_all', 'Clear all'))

const removeLabel = (filter: ICatalogFilterTag) => t('catalog_index.remove_filter', 'Remove the {label} filter', { label: filter.label })

/*********************************************************
 * Interactions
 ********************************************************/
const handleRemove = (filter: ICatalogFilterTag) => {
    emits('remove', filter)
}

const handleClear = () => {
    emits('clear')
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
.catalog-active {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 14px;

    &__count {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
        color: var(--origam-color__text---primary);
    }

    &__total {
        font-weight: 500;
        color: var(--origam-color__text---source);
    }

    &__tags {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__tag {
        --origam-chip---background-color: var(--origam-color__action--primary---bg);
        --origam-chip---color: var(--origam-color__action--primary---fg);
    }

    &__clear {
        --origam-btn---color: var(--origam-color__action--primary---fgSubtle);

        text-decoration: underline;
        text-transform: none;
        letter-spacing: normal;
    }
}
</style>

<template>
  <nav
    v-if="hasNeighbours"
    class="catalog-prev-next"
    :aria-label="label"
    data-cy="catalog-prev-next"
  >
    <template
      v-for="entry in cells"
      :key="entry.key"
    >
      <nuxt-link
        v-if="entry.cell"
        :to="entry.cell.href"
        :rel="entry.cell.direction"
        class="catalog-prev-next__cell"
        :class="`catalog-prev-next__cell--${entry.cell.direction}`"
        :aria-label="entry.cell.ariaLabel"
        :data-cy="`catalog-${entry.cell.direction}`"
      >
        <span class="catalog-prev-next__hint home-eyebrow">
          {{ entry.cell.hint }}
          <origam-icon
            :icon="entry.cell.icon"
            size="16"
            aria-hidden="true"
          />
        </span>

        <origam-title
          tag="span"
          class="catalog-prev-next__name"
        >
          {{ entry.cell.name }}
        </origam-title>

        <span
          v-if="entry.cell.category"
          class="catalog-prev-next__category"
        >
          <span
            v-if="entry.cell.isOtherCategory"
            class="catalog-prev-next__cross"
            data-cy="catalog-other-category"
          >{{ t('catalog_nav.other_category', 'Other category') }} &middot; </span>{{ entry.cell.category }}
        </span>

        <span
          v-if="entry.cell.description"
          class="catalog-prev-next__description"
        >{{ entry.cell.description }}</span>
      </nuxt-link>

      <span
        v-else
        class="catalog-prev-next__void"
        aria-hidden="true"
      />
    </template>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import { useCatalogPrevNext } from '~/composables/useCatalogPrevNext'
import { useT } from '~/composables/useT'

import { CATALOG_NEIGHBOUR_DIRECTION } from '~/enums/catalog-neighbour-direction.enum'

import type { ICatalogDetailNavEmits, ICatalogDetailNavSlots, ICatalogPrevNextProps } from '~/interfaces/catalog-detail-nav.interface'

const props = defineProps<ICatalogPrevNextProps>()

defineEmits<ICatalogDetailNavEmits>()

defineSlots<ICatalogDetailNavSlots>()

/*********************************************************
 * Cellules
 *
 * @description
 * « Liste à filets » (#1700) : deux cellules entre deux filets, un seul lien
 * par cellule. Une fiche n'a pas toujours les deux voisins : la cellule absente
 * garde sa place (vide, masquée aux lecteurs d'écran) pour que « suivant » reste
 * à droite. L'ordre vient du serveur pour une fiche, du catalogue pour une liste.
 ********************************************************/
const { t } = useT()
const { label, prev, next, links } = useCatalogPrevNext(props)

const cells = computed(() => [
    { key: CATALOG_NEIGHBOUR_DIRECTION.PREV, cell: prev.value },
    { key: CATALOG_NEIGHBOUR_DIRECTION.NEXT, cell: next.value }
])

const hasNeighbours = computed(() => prev.value !== null || next.value !== null)

/*********************************************************
 * Head
 *
 * @description
 * `<link rel="prev|next">` : les liens de la page, mis à la disposition des
 * robots et des navigateurs.
 ********************************************************/
useHead({
    link: computed(() => links.value.map(link => ({ rel: link.rel, href: link.href })))
})

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.catalog-prev-next {
    --catalog-prev-next---rule: var(--origam-color__border---default);

    display: grid;
    inline-size: 100%;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border-block: 1px solid var(--catalog-prev-next---rule);

    &__void {
        display: block;
    }

    &__cell {
        display: grid;
        gap: 6px;
        align-content: start;
        min-block-size: 44px;
        padding: 28px 24px;
        color: var(--origam-color__text---primary);
        text-decoration: none;
        transition: background-color 0.2s;

        &:hover {
            background-color: var(--origam-color__surface---overlay);
        }

        &:focus-visible {
            outline: 2px solid var(--origam-color__border---focus);
            outline-offset: -2px;
            border-radius: var(--origam-radius---lg, 12px);
        }

        &--next {
            justify-items: end;
            text-align: end;
        }
    }

    // Le filet vertical sépare les deux cellules, qu'une des deux soit vide ou non.
    &__cell--next,
    &__void + &__cell {
        border-inline-start: 1px solid var(--catalog-prev-next---rule);
    }

    &__hint {
        margin: 0;
    }

    &__cell--next &__hint {
        flex-direction: row-reverse;
    }

    &__name {
        margin: 0;
        font-size: var(--home-fs-h2);
        font-weight: var(--home-fw-title);
        line-height: 1.1;
        letter-spacing: var(--home-ls-title);
        overflow-wrap: anywhere;
    }

    &__category {
        font-size: 15px;
        font-weight: var(--origam-font__weight---semibold, 600);
        line-height: 1.6;
    }

    &__cross {
        color: var(--origam-color__primary---600);
    }

    &__description {
        max-inline-size: 46ch;
        font-family: var(--origam-font__family---mono, monospace);
        font-size: 14.5px;
        line-height: 1.5;
        color: var(--origam-color__text---secondary);
    }
}

@media (max-width: 560px) {
    .catalog-prev-next {
        grid-template-columns: minmax(0, 1fr);

        &__void {
            display: none;
        }

        &__cell--next,
        &__void + &__cell {
            border-inline-start: 0;
        }

        &__cell--prev + &__cell--next {
            border-block-start: 1px solid var(--catalog-prev-next---rule);
        }

        &__name {
            font-size: 28px;
            line-height: 1.15;
            letter-spacing: -0.03em;
        }
    }
}

@media (prefers-reduced-motion: reduce) {
    .catalog-prev-next__cell {
        transition: none;
    }
}
</style>

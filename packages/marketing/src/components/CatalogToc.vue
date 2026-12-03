<template>
  <div class="catalog-toc-col">
    <nav
      class="catalog-toc"
      :aria-labelledby="headingId"
      :data-cy="`${category}-toc`"
    >
      <p
        :id="headingId"
        class="catalog-toc__heading"
      >
        {{ t('catalog_fiche.toc_heading', 'On this page') }}
      </p>

      <ol
        class="catalog-toc__list"
        :style="railStyle"
      >
        <li
          v-for="section in sections"
          :key="section.id"
          class="catalog-toc__item"
        >
          <a
            class="catalog-toc__link"
            :href="`#${section.id}`"
            :aria-current="section.id === activeId ? 'location' : undefined"
            :data-cy="`${category}-toc-link`"
            @click.prevent="handleClick(section.id)"
          >
            {{ section.label }}
          </a>
        </li>
      </ol>
    </nav>
  </div>

  <nav
    class="catalog-toc-strip"
    :aria-label="t('catalog_fiche.toc_heading', 'On this page')"
    :data-cy="`${category}-toc-strip`"
    :style="stripStyle"
  >
    <ol class="catalog-toc-strip__list">
      <li
        v-for="section in sections"
        :key="section.id"
        class="catalog-toc-strip__item"
      >
        <a
          class="catalog-toc-strip__link"
          :href="`#${section.id}`"
          :aria-current="section.id === activeId ? 'location' : undefined"
          :data-cy="`${category}-toc-strip-link`"
          @click.prevent="handleClick(section.id)"
        >
          {{ section.label }}
        </a>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { computed, toRef, useId } from 'vue'
import { useCatalogToc } from '~/composables/useCatalogToc'
import { useT } from '~/composables/useT'
import type { ICatalogTocProps } from '~/interfaces/catalog-fiche.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Sommaire collant d'une fiche (#1621, option C1 « rail d'encre »). Une seule liste de
 * sections, deux mises en page : un rail vertical dans la gouttière à gauche (≥ 1025 px),
 * une bande collante de puces défilantes en dessous. Le CSS choisit laquelle se voit.
 * `nav` / `ol` / `a` natifs : `origam-list` rend un listbox, qui n'a pas la sémantique d'un sommaire (exception « ol d'un sommaire » de la règle tout-Origam).
 ********************************************************/
const props = defineProps<ICatalogTocProps>()

defineEmits([])

defineSlots<Record<string, never>>()

/*********************************************************
 * Section lue
 *
 * @description
 * `progress` (0..1) alimente `--p` : l'encre du rail, ou le trait de la bande, monte
 * jusqu'à l'item lu.
 ********************************************************/
const { t } = useT()
const headingId = useId()
const { activeId, progress, scrollTo } = useCatalogToc(toRef(props, 'sections'))

const railStyle = computed(() => ({ '--n': props.sections.length, '--p': progress.value }))
const stripStyle = computed(() => ({ '--p': progress.value }))

const handleClick = (id: string) => {
    scrollTo(id)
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
.catalog-toc-col {
    // Colonne de la gouttière : absolue sur la hauteur de la fiche, le rail y colle (sticky).
    position: absolute;
    z-index: 5;
    inset-block: 0;
    inset-inline-start: max(var(--home-gutter), calc((100% - 1200px) / 2 + var(--home-gutter)));
    inline-size: calc(var(--catalog-fiche---toc-width) - 40px);
    pointer-events: none;
}

.catalog-toc {
    position: sticky;
    top: calc(var(--origam-layout---position-top, 0px) + 28px);
    padding-block-start: 72px;
    pointer-events: auto;

    &__heading {
        margin: 0 0 14px;
        font-size: var(--home-fs-eyebrow);
        font-weight: var(--origam-font__weight---bold, 700);
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--origam-color__text---secondary);
    }

    // Le rail : un trait de pinceau sec vertical, grisé ; le même, encré, se découvre jusqu'à l'item lu.
    &__list {
        position: relative;
        display: grid;
        margin: 0;
        padding: 0 0 0 30px;
        list-style: none;

        &::before,
        &::after {
            content: '';
            position: absolute;
            inset-block-start: 6px;
            inset-inline-start: 6px;
            inline-size: calc(var(--n) * var(--catalog-toc---item-size) - 12px);
            block-size: 12px;
            transform-origin: 0 0;
            transform: rotate(90deg) translateY(-100%);
            background: image-set(url('/brand/enso/shared/brush-dry-1200.avif') 1x, url('/brand/enso/shared/brush-dry-2133.avif') 2x) 0 0 / 100% 100% no-repeat;
        }

        &::before {
            opacity: 0.22;
            filter: grayscale(1);
        }

        &::after {
            clip-path: inset(0 calc(100% - var(--p) * 100%) 0 0);
        }
    }

    &__link {
        position: relative;
        display: flex;
        align-items: center;
        min-block-size: var(--catalog-toc---item-size);
        border-radius: 6px;
        font-size: 0.906rem;
        color: var(--origam-color__text---secondary);
        text-decoration: none;

        &:hover {
            color: var(--origam-color__text---primary);
        }

        &:focus-visible {
            outline: 3px solid var(--origam-color__action--primary---bg);
            outline-offset: 2px;
        }

        // La lue : graisse 700 et la marque dorée de l'eyebrow dans la marge du rail.
        &[aria-current] {
            font-weight: 700;
            color: var(--origam-color__text---primary);

            &::before {
                content: '';
                position: absolute;
                inset-inline-start: -33px;
                inline-size: 16px;
                block-size: 22px;
                background: image-set(url('/brand/enso/shared/gold-tick-60.avif') 1x, url('/brand/enso/shared/gold-tick-120.avif') 2x) center / contain no-repeat;
                transform: rotate(28deg);
            }
        }
    }
}

// Bande collante de puces défilantes : la progression est un trait horizontal sous la bande.
.catalog-toc-strip {
    display: none;
}

@media (max-width: 1024px) {
    .catalog-toc-col {
        display: none;
    }

    .catalog-toc-strip {
        position: sticky;
        top: var(--origam-layout---position-top, 0px);
        z-index: 20;
        display: block;
        background: color-mix(in srgb, var(--origam-color__surface---default) 92%, transparent);
        backdrop-filter: blur(8px);

        &::after {
            content: '';
            display: block;
            block-size: 7px;
            background: image-set(url('/brand/enso/shared/brush-dry-1200.avif') 1x, url('/brand/enso/shared/brush-dry-2133.avif') 2x) 0 0 / 100% 100% no-repeat;
            clip-path: inset(0 calc(100% - var(--p) * 100%) 0 0);
        }

        &__list {
            display: flex;
            gap: 4px;
            margin: 0;
            padding: 6px max(16px, 4vw) 10px;
            overflow-x: auto;
            list-style: none;
            scrollbar-width: none;
        }

        &__link {
            position: relative;
            display: inline-flex;
            align-items: center;
            min-block-size: 44px;
            padding-inline: 12px;
            border-radius: 6px;
            font-size: 0.875rem;
            white-space: nowrap;
            color: var(--origam-color__text---secondary);
            text-decoration: none;

            &:focus-visible {
                outline: 3px solid var(--origam-color__action--primary---bg);
                outline-offset: -3px;
            }

            // L'active : graisse 700 et trait doré dessous.
            &[aria-current] {
                font-weight: 700;
                color: var(--origam-color__text---primary);

                &::after {
                    content: '';
                    position: absolute;
                    inset-inline: 8px;
                    inset-block-end: 6px;
                    block-size: 6px;
                    background: image-set(url('/brand/enso/shared/brush-gold-480.avif') 1x, url('/brand/enso/shared/brush-gold-960.avif') 2x) 0 50% / 100% 100% no-repeat;
                }
            }
        }
    }
}

@media (prefers-reduced-motion: no-preference) {
    .catalog-toc__list::after {
        transition: clip-path 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
    }

    .catalog-toc-strip::after {
        transition: clip-path 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
    }
}
</style>

<style>
:root {
  --catalog-toc---item-size: 40px;
  --catalog-fiche---toc-width: 236px;
}

@media (max-width: 1024px) {
  :root {
    --catalog-fiche---toc-width: 0px;
  }
}
</style>

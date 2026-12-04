<template>
  <origam-breadcrumb
    class="catalog-breadcrumb"
    :items="items"
    divider="/"
    :border="0"
    :data-cy="`${kind}-breadcrumb`"
  >
    <template
      v-if="hasName"
      #[categorySlotName]
    >
      <origam-menu location="bottom">
        <template #activator="{ props: menuProps }">
          <origam-btn
            variant="text"
            size="small"
            :elevation="0"
            :append-icon="MDI_ICONS.CHEVRON_DOWN"
            :aria-label="categoryMenuLabel"
            :data-cy="`${kind}-breadcrumb-catalog`"
            v-bind="menuProps"
          >
            {{ categoryLabel }}
          </origam-btn>
        </template>

        <template #default>
          <origam-list nav>
            <origam-list-item
              v-for="item in CATALOG_CATEGORIES"
              :key="item.kind"
              :title="t(item.labelKey, item.labelFallback)"
              link
              :to="localeHref(item.route)"
              :active="item.kind === kind"
              :data-cy="`breadcrumb-category-${item.kind}`"
            />
          </origam-list>
        </template>
      </origam-menu>
    </template>
  </origam-breadcrumb>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { MDI_ICONS } from 'origam/enums'

import { useLocaleHref } from '~/composables/useLocaleHref'
import { useT } from '~/composables/useT'

import { CATALOG_CATEGORIES } from '~/consts/catalog-category.const'
import { CATALOG_BREADCRUMB_CATEGORY_SLOT } from '~/consts/catalog-detail-nav.const'

import type { ICatalogBreadcrumbProps, ICatalogDetailNavEmits, ICatalogDetailNavSlots } from '~/interfaces/catalog-detail-nav.interface'

const props = withDefaults(defineProps<ICatalogBreadcrumbProps>(), {
    name: undefined,
    parent: null
})

defineEmits<ICatalogDetailNavEmits>()

defineSlots<ICatalogDetailNavSlots>()

/*********************************************************
 * Catégorie
 *
 * @description
 * Sur une fiche, le maillon « catégorie » est un menu : on change de catégorie
 * sans repasser par l'index. Sur la liste, la catégorie EST la page courante :
 * pas de menu. Les libellés sont les noms COMPLETS (`nav.*`), ceux de l'app bar.
 ********************************************************/
const { t } = useT()
const { localeHref } = useLocaleHref()

const categorySlotName = CATALOG_BREADCRUMB_CATEGORY_SLOT

const category = computed(() => CATALOG_CATEGORIES.find(f => f.kind === props.kind))

const categoryLabel = computed(() => (category.value ? t(category.value.labelKey, category.value.labelFallback) : props.kind))

const categoryMenuLabel = computed(() => t('catalog_nav.category_menu_label', 'Change category — current: {name}', { name: categoryLabel.value }))

/*********************************************************
 * Maillons
 *
 * @description
 * Accueil › Fonctionnalités (les huit catégories vivent dans cette section de
 * la navigation, sans page propre) › catégorie › [parent] › entrée. Même fil
 * sur la liste et sur la fiche (#1700). Le maillon 2 est rendu par le slot (le
 * menu) sur une fiche ; son `title` garde une entrée valide si le slot manque.
 ********************************************************/
const hasName = computed(() => Boolean(props.name))

const items = computed(() => {
    const crumbs: Array<Record<string, string>> = [
        { title: t('nav.home', 'Home'), to: localeHref('/') },
        { title: t('nav.sections.features', 'Features') },
        hasName.value ? { title: categoryLabel.value, to: localeHref(category.value?.route ?? '/') } : { title: categoryLabel.value }
    ]

    if (props.parent) {
        crumbs.push({
            title: props.parent.name,
            to: localeHref(`${category.value?.route ?? ''}/${props.parent.slug}`),
            'data-cy': `${props.kind}-breadcrumb-parent-${props.parent.slug}`
        })
    }

    if (hasName.value) crumbs.push({ title: props.name as string, 'data-cy': `${props.kind}-breadcrumb-current` })

    return crumbs
})
</script>

<style scoped lang="scss">
.catalog-breadcrumb {
    // Le menu de catégorie se lit comme les autres maillons : même corps, même graisse, sans le gabarit d'un bouton.
    :deep(.origam-btn) {
        --origam-btn---font-size: inherit;
        --origam-btn---font-weight: inherit;
        --origam-btn---letter-spacing: normal;
        --origam-btn---padding-inline: 0.25rem;
        --origam-btn---padding-block: 0;

        min-inline-size: 0;
        block-size: auto;
        text-transform: none;
    }
}
</style>

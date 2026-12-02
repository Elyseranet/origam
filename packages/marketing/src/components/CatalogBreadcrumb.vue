<template>
  <origam-breadcrumb
    class="catalog-breadcrumb"
    :items="items"
    divider="/"
    :border="0"
    :data-cy="`${kind}-breadcrumb`"
  >
    <template #[categorySlotName]>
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
    parent: null
})

defineEmits<ICatalogDetailNavEmits>()

defineSlots<ICatalogDetailNavSlots>()

/*********************************************************
 * Catégorie
 *
 * @description
 * Le premier maillon est un menu : on change de catégorie sans repasser par
 * l'index. Les libellés sont les noms COMPLETS (`nav.*`), ceux de l'app bar.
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
 * Le maillon 0 est rendu par le slot (le menu) ; son `title` ne sert qu'à
 * garder une entrée valide pour le composant si le slot venait à manquer.
 ********************************************************/
const items = computed(() => {
    const crumbs: Array<Record<string, string>> = [{ title: categoryLabel.value, to: localeHref(category.value?.route ?? '/') }]

    if (props.parent) {
        crumbs.push({
            title: props.parent.name,
            to: localeHref(`${category.value?.route ?? ''}/${props.parent.slug}`),
            'data-cy': `${props.kind}-breadcrumb-parent-${props.parent.slug}`
        })
    }

    crumbs.push({ title: props.name, 'data-cy': `${props.kind}-breadcrumb-current` })

    return crumbs
})
</script>

<style scoped lang="scss">
.catalog-breadcrumb {
    margin-inline-start: calc(-1 * var(--origam-space---3, 0.75rem));
}
</style>

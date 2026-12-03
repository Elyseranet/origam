<template>
  <div
    class="prop-groups"
    data-cy="component-props-table"
  >
    <origam-expansion-panels
      v-model="openGroups"
      multiple
      flat
      eager
      class="prop-groups__panels"
    >
      <origam-expansion-panel
        v-for="group in groups"
        :key="group.id"
        :value="group.id"
        elevation="0"
        border-color="var(--origam-color__border---default)"
        class="prop-groups__panel"
        :data-cy="`prop-group-${group.id}`"
      >
        <template #title>
          <span class="prop-groups__title">{{ t(display[group.id].labelKey, display[group.id].labelFallback) }}</span>
          <span class="prop-groups__count">{{ tn('components.detail.props.group_count', group.rows.length, { one: '{count} prop', other: '{count} props' }) }}</span>
        </template>

        <row-list
          :items="group.rows"
          row-prefix="prop-row"
          :copy-value="propCopyAttr"
          fold-undocumented
        />
      </origam-expansion-panel>
    </origam-expansion-panels>
  </div>
</template>

<script setup lang="ts">
  import type { IComponentPropGroupsProps } from "~/interfaces/component-prop-groups.interface";
  import { THEME_BUILDER_PROP_GROUP_DISPLAY } from "~/consts/theme-builder-groups.const";
  import { groupPropRows, propCopyAttr } from "~/utils/reference-row.util";

  const props = defineProps<IComponentPropGroupsProps>()

  const { t, tn } = useT()

  const display = THEME_BUILDER_PROP_GROUP_DISPLAY
  const groups = computed(() => groupPropRows(props.items))

  // Le premier groupe est ouvert : la page ne s'ouvre pas sur 107 lignes, et on voit à quoi ressemble un groupe.
  const openGroups = ref<string[]>(groups.value.length ? [groups.value[0].id] : [])
</script>

<style scoped lang="scss">
  .prop-groups {
    /*
     * Le bouton d'en-tête d'`OrigamExpansionPanel` n'est pas positionné : son voile `__overlay`
     * (absolu, 100 % × 100 %) s'ancre alors sur le panneau entier et recouvre le contenu — survol,
     * bouton de copie et sélection de texte des lignes mortes (mesuré : `elementFromPoint` rend le voile).
     * Contournement ici, le défaut est dans le DS.
     */
    :deep(.origam-expansion-panel-header) {
      position: relative;
    }

    /* La liste de props habite déjà le cadre du groupe : pas de second cadre dedans. */
    :deep(.prop-list) {
      border: 0;
      border-radius: 0;
    }

    &__title {
      font-weight: 600;
    }

    &__count {
      margin-inline-start: var(--origam-space---3, 0.75rem);
      font-size: var(--origam-font__size---sm, 0.75rem);
      color: var(--origam-color__text---secondary);
    }
  }
</style>

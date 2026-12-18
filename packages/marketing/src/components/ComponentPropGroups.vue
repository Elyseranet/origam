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
          <span class="prop-groups__title">{{ group.interfaceName || t('components.detail.props.group_other', 'Other props') }}</span>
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
  import { groupPropRowsByInterface, propCopyAttr } from "~/utils/reference-row.util";

  const props = defineProps<IComponentPropGroupsProps>()

  const { t, tn } = useT()

  // Une pastille par interface déclarante ; `other` porte les props dont l'origine n'est pas encore extraite.
  const groups = computed(() => groupPropRowsByInterface(props.items).map(group => ({ ...group, id: group.interfaceName || 'other' })))

  // Le premier groupe (les props propres du composant) est ouvert : la page ne s'ouvre pas sur 107 lignes.
  const openGroups = ref<string[]>(groups.value.length ? [groups.value[0].id] : [])
</script>

<style scoped lang="scss">
  .prop-groups {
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

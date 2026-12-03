<template>
  <nav
    class="tb-theme-nav"
    :aria-label="t('theming.scope.groups_label', 'Theme groups')"
    data-cy="theming-theme-nav"
  >
    <p class="tb-theme-nav__count">
      {{ tn('theming.scope.group_count', sections.length, { one: '{count} group', other: '{count} groups' }) }}
    </p>

    <ul class="tb-theme-nav__items">
      <li
        v-for="section in sections"
        :key="section.id"
      >
        <button
          type="button"
          class="tb-theme-nav__item"
          :class="{ 'tb-theme-nav__item--active': section.id === activeGroup }"
          :aria-current="section.id === activeGroup ? 'true' : undefined"
          :data-cy="`theming-theme-nav-${section.id}`"
          @click="emit('select', section.id)"
        >
          {{ groupLabel(section.id) }}
        </button>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
  import { useT } from '~/composables/useT'
  import type { IThemeBuilderThemeNavEmits, IThemeBuilderThemeNavProps } from '~/interfaces/theme-builder.interface'
  import { humanizeSegment, themeKeyPart } from '~/utils/theme-builder-vars.util'

  defineProps<IThemeBuilderThemeNavProps>()

  const emit = defineEmits<IThemeBuilderThemeNavEmits>()

  const { t, tn } = useT()

  const groupLabel = (id: string): string => t(`theming.theme_group.${ themeKeyPart(id) }`, humanizeSegment(id))
</script>

<style scoped lang="scss">
  .tb-theme-nav {
    background-color: var(--origam-color__surface---default);
    border-inline-end: 1px solid var(--origam-color__border---subtle);

    &__count {
      margin: 0;
      padding: var(--origam-space---2) var(--origam-space---4);
      font-size: var(--origam-font__size---xs);
      color: var(--origam-color__text---secondary);
    }

    &__items {
      margin: 0;
      padding: 0 0 var(--origam-space---3);
      list-style: none;
    }

    &__item {
      display: block;
      inline-size: 100%;
      padding: var(--origam-space---2) var(--origam-space---4);
      text-align: start;
      background: transparent;
      border: none;
      border-inline-start: 2px solid transparent;
      cursor: pointer;
      font: inherit;
      font-size: var(--origam-font__size---sm);
      color: var(--origam-color__text---secondary);

      &:hover {
        background-color: var(--origam-color__surface---raised);
        color: var(--origam-color__text---primary);
      }

      &:focus-visible {
        outline: 2px solid var(--origam-color__border---focus);
        outline-offset: -2px;
      }

      &--active {
        color: var(--origam-color__text---primary);
        font-weight: var(--origam-font__weight---bold);
        border-inline-start-color: var(--origam-color__action--primary---bg);
        background-color: var(--origam-color__surface---raised);
      }
    }
  }
</style>

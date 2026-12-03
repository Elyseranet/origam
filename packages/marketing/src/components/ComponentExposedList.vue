<template>
  <dl
    class="exposed-list"
    data-cy="component-exposed-table"
  >
    <div
      v-for="view in views"
      :key="view.item.label"
      class="exposed-list__item"
      :data-cy="`exposed-row-${view.item.label}`"
    >
      <dt class="exposed-list__dt">
        <span class="exposed-list__name">{{ view.item.label }}{{ view.kind === EXPOSED_KIND.METHOD ? `(${view.params})` : '' }}</span>
        <origam-chip
          size="x-small"
          :color="view.kind === EXPOSED_KIND.METHOD ? 'primary' : undefined"
          :variant="view.kind === EXPOSED_KIND.METHOD ? 'tonal' : 'outlined'"
          class="exposed-list__kind"
          :data-kind="view.kind"
        >
          {{ t(EXPOSED_KIND_LABELS[view.kind].key, EXPOSED_KIND_LABELS[view.kind].fallback) }}
        </origam-chip>
        <origam-clipboard
          size="x-small"
          elevation="0"
          :value="view.item.label"
          class="exposed-list__copy"
          :aria-label="`${t('reference.row_list.copy_label', 'Copy')} ${view.item.label}`"
        />
      </dt>
      <dd
        v-if="view.returns"
        class="exposed-list__type"
      >
        <span class="exposed-list__type-label">{{ view.kind === EXPOSED_KIND.METHOD ? t('components.detail.exposed.returns', 'Returns') : t('components.detail.exposed.type', 'Type') }}</span>
        <origam-code
          :code="view.returns"
          lang="typescript"
          compact
          wrap
          flat
          hide-header
          class="exposed-list__code"
        />
      </dd>
      <dd class="exposed-list__dd">
        <template v-if="view.description">{{ view.description }}</template>
        <span
          v-else
          class="exposed-list__undocumented"
        >{{ t('reference.row_list.undocumented', 'Not documented yet') }}</span>
      </dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
  import type { IComponentExposedListProps } from "~/interfaces/component-exposed-list.interface";
  import { EXPOSED_KIND_LABELS } from "~/consts/reference-row.const";
  import { EXPOSED_KIND } from "~/enums/reference-row.enum";
  import { exposedView } from "~/utils/reference-row.util";

  const props = defineProps<IComponentExposedListProps>()

  const { t } = useT()

  // Une seule liste, dans l'ordre de la source : le badge dit la nature, le type est du texte qui passe à la ligne.
  const views = computed(() => props.items.map(item => ({
    item,
    ...exposedView(item.type),
    description: ((item.descriptionKey ? t(item.descriptionKey, item.descriptionFallback) : item.descriptionFallback) ?? '').trim()
  })))
</script>

<style scoped lang="scss">
  .exposed-list {
    margin: 0;
    border: 1px solid var(--origam-color__border---default);
    border-radius: var(--origam-radius---lg, 8px);
    overflow: hidden;

    &__item {
      display: grid;
      gap: var(--origam-space---1, 0.25rem);
      padding: var(--origam-space---3, 0.75rem) var(--origam-space---4, 1rem);
      border-block-end: 1px solid var(--origam-color__border---subtle);

      &:last-child {
        border-block-end: none;
      }

      &:hover .exposed-list__copy {
        opacity: 1;
      }
    }

    &__dt {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--origam-space---2, 0.5rem);
    }

    &__name {
      font-family: var(--origam-font__family---mono, monospace);
      font-size: var(--origam-font__size---md, 0.875rem);
      font-weight: 600;
      color: var(--origam-color__text---primary);
      overflow-wrap: anywhere;
    }

    &__copy {
      opacity: 0;
      transition: opacity 100ms;
      color: var(--origam-color__text---tertiary);
    }

    &__type,
    &__dd {
      margin: 0;
      min-inline-size: 0;
    }

    &__type {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: var(--origam-space---2, 0.5rem);
    }

    &__type-label {
      font-size: 0.65rem;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--origam-color__text---secondary);
    }

    &__code {
      flex: 1 1 12rem;
      min-inline-size: 0;
      font-size: var(--origam-font__size---sm, 0.75rem);
    }

    &__dd {
      max-inline-size: 72ch;
      font-size: var(--origam-font__size---md, 0.875rem);
      line-height: 1.6;
      color: var(--origam-color__text---secondary);
    }

    &__undocumented {
      font-style: italic;
    }
  }
</style>

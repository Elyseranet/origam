<template>
  <dl
    class="customize-list"
    data-cy="component-customize-list"
  >
    <div
      v-for="row in rows"
      :key="row.cssVar"
      class="customize-list__item"
      :data-cy="`customize-row-${row.cssVar.replace(/^--origam-/, '')}`"
    >
      <dt class="customize-list__dt">
        <span class="customize-list__title">{{ row.title }}</span>
        <span class="customize-list__css-var">
          <code class="customize-list__code">{{ row.cssVar }}</code>
          <origam-clipboard
            size="x-small"
            elevation="0"
            :value="row.cssVar"
            class="customize-list__copy"
            :aria-label="`${t('reference.row_list.copy_label', 'Copy')} ${row.cssVar}`"
          />
        </span>
      </dt>
      <dd
        v-if="row.literal || row.preview !== CUSTOMIZE_PREVIEW.NONE"
        class="customize-list__default"
      >
        <span class="customize-list__label">{{ t('reference.row_list.default_label', 'Default') }}</span>
        <span
          v-if="row.preview !== CUSTOMIZE_PREVIEW.NONE"
          class="customize-list__preview"
          :class="`customize-list__preview--${row.preview}`"
          :style="{ '--customize-var': `var(${row.cssVar})` }"
          aria-hidden="true"
        />
        <code
          v-if="row.literal"
          class="customize-list__code"
        >{{ row.literal }}</code>
      </dd>
      <dd class="customize-list__dd">
        <template v-if="description(row)">{{ description(row) }}</template>
        <span
          v-else
          class="customize-list__undocumented"
        >{{ t('reference.row_list.undocumented', 'Not documented yet') }}</span>
      </dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
  import type { IComponentCustomizeListProps } from "~/interfaces/component-customize-list.interface";
  import type { ICustomizeRow } from "~/interfaces/reference-row.interface";
  import { CUSTOMIZE_PREVIEW } from "~/enums/reference-row.enum";
  import { customizeRows } from "~/utils/reference-row.util";

  const props = defineProps<IComponentCustomizeListProps>()

  const { t } = useT()

  const rows = computed(() => customizeRows(props.cssVars, props.tokens))

  const description = (row: ICustomizeRow) =>
    ((row.descriptionKey ? t(row.descriptionKey, row.descriptionFallback) : row.descriptionFallback) ?? '').trim()
</script>

<style scoped lang="scss">
  .customize-list {
    container-type: inline-size;
    margin: 0;
    border: 1px solid var(--origam-color__border---default);
    border-radius: var(--origam-radius---lg, 8px);
    overflow: hidden;

    &__item {
      display: grid;
      grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
      gap: var(--origam-space---1, 0.25rem) var(--origam-space---4, 1rem);
      align-items: center;
      padding: var(--origam-space---3, 0.75rem) var(--origam-space---4, 1rem);
      border-block-end: 1px solid var(--origam-color__border---subtle);

      &:last-child {
        border-block-end: none;
      }

      &:hover .customize-list__copy {
        opacity: 1;
      }
    }

    &__dt {
      display: grid;
      gap: 2px;
      min-inline-size: 0;
    }

    &__title {
      font-weight: 600;
      font-size: var(--origam-font__size---md, 0.875rem);
      color: var(--origam-color__text---primary);
      overflow-wrap: anywhere;
    }

    &__css-var {
      display: flex;
      align-items: center;
      gap: var(--origam-space---1, 0.25rem);
      min-inline-size: 0;
    }

    &__code {
      font-family: var(--origam-font__family---mono, monospace);
      font-size: var(--origam-font__size---sm, 0.75rem);
      color: var(--origam-color__text---secondary);
      overflow-wrap: anywhere;
    }

    &__copy {
      opacity: 0;
      transition: opacity 100ms;
      color: var(--origam-color__text---tertiary);
    }

    &__default,
    &__dd {
      margin: 0;
      min-inline-size: 0;
    }

    &__default {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--origam-space---2, 0.5rem);
      justify-self: start;
    }

    &__label {
      font-size: 0.65rem;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--origam-color__text---secondary);
    }

    /* L'aperçu applique la variable elle-même à la propriété qu'elle gouverne : il peint le défaut réel, dans le thème courant. */
    &__preview {
      inline-size: 1.25rem;
      block-size: 1.25rem;
      flex: none;
      border: 1px solid var(--origam-color__border---default);
      border-radius: var(--origam-radius---sm, 4px);

      &--color {
        background-color: var(--customize-var);
      }

      &--radius {
        border-radius: var(--customize-var);
        border-color: var(--origam-color__text---secondary);
      }

      &--shadow {
        box-shadow: var(--customize-var);
      }
    }

    &__dd {
      grid-column: 1 / -1;
      max-inline-size: 72ch;
      font-size: var(--origam-font__size---md, 0.875rem);
      line-height: 1.6;
      color: var(--origam-color__text---secondary);
    }

    &__undocumented {
      font-style: italic;
    }
  }

  @container (max-width: 520px) {
    .customize-list__item {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>

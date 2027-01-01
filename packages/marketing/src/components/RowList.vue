<template>
  <div
    :id="id"
    :style="RowListStyles"
    :class="RowListClasses"
    v-bind="$attrs"
  >
    <dl class="prop-list__list">
      <slot name="default">
        <div
          v-for="(view, key) in shownItems"
          :key="key"
          class="prop-list__item"
          :class="{ 'prop-list__item--row': !$slots.item, 'prop-list__item--typeless': !view.item.type && !$slots.type }"
          :data-cy="view.dataCy"
        >
          <slot
            name="item"
            v-bind="{ item: view.item }"
          >
            <dt class="prop-list__dt">
              <slot
                name="title"
                v-bind="{ label: view.item.label, item: view.item }"
              >
                <span class="prop-list__name-btn">
                  <span class="prop-list__name-mono">
                    <slot
                      name="name"
                      v-bind="{ label: view.item.label, item: view.item }"
                    >{{ view.item.label }}</slot>
                  </span>
                  <copy-button
                    v-if="view.item.label"
                    :value="view.copyValue"
                    :label="view.item.label"
                    class="prop-list__copy-icon"
                  />
                </span>
                <slot
                  name="required"
                  v-bind="{ required: !!view.item.required }"
                >
                  <origam-chip
                    v-if="view.item.required"
                    size="x-small"
                    color="danger"
                    pill
                    class="prop-list__required-badge"
                  >
                    {{ t('reference.row_list.required', 'required') }}
                  </origam-chip>
                </slot>
              </slot>
            </dt>
            <dd
              v-if="view.item.type || $slots.type"
              class="prop-list__ty"
            >
              <slot
                name="type"
                v-bind="{ type: view.item.type }"
              >
                <nuxt-link
                  v-if="view.typeHref"
                  :to="view.typeHref"
                  class="prop-list__type-link"
                >
                  <origam-chip
                    size="x-small"
                    :color="view.typeKind === 'enum' ? 'secondary' : 'primary'"
                    class="prop-list__type-chip"
                  >
                    {{ view.typeLabel }}
                  </origam-chip>
                </nuxt-link>
                <origam-chip
                  v-else
                  size="x-small"
                  class="prop-list__type-chip prop-list__type-chip--primitive"
                >
                  {{ view.typeLabel }}
                </origam-chip>
              </slot>
            </dd>
            <dd
              v-if="view.hasDefault || $slots.value"
              class="prop-list__df"
            >
              <slot
                name="value"
                v-bind="{ value: view.item.value }"
              >
                <span class="prop-list__default"><span class="prop-list__default-label">{{ t('reference.row_list.default_label', 'Default') }}</span> {{ view.defaultText }}</span>
              </slot>
            </dd>
            <dd class="prop-list__dd">
              <slot
                name="description"
                v-bind="{ descriptionKey: view.item.descriptionKey, descriptionFallback: view.item.descriptionFallback }"
              >
                <template v-if="view.description"><inline-code-text :text="view.description" /></template>
                <span
                  v-else-if="!silentUndocumented"
                  class="prop-list__undocumented"
                >{{ t('reference.row_list.undocumented', 'Not documented yet') }}</span>
              </slot>
            </dd>
          </slot>
        </div>
      </slot>
    </dl>

    <origam-expansion-panels
      v-if="foldedItems.length"
      class="prop-list__fold"
      :data-cy="`${rowPrefix}-undocumented`"
    >
      <origam-expansion-panel
        :title="tn('reference.row_list.fold', foldedItems.length, { one: '{count} not documented yet', other: '{count} not documented yet' })"
        elevation="0"
        rounded="0"
        border-color="var(--origam-color__border---subtle)"
      >
        <div class="prop-list__fold-names">
          <origam-chip
            v-for="view in foldedItems"
            :key="view.item.label"
            size="x-small"
            class="prop-list__fold-name"
            :data-cy="view.dataCy"
          >
            {{ view.item.label }}
          </origam-chip>
        </div>
      </origam-expansion-panel>
    </origam-expansion-panels>
  </div>
</template>

<script setup lang="ts">
  import type { StyleValue } from "vue";
  import type { IRowListEmits, IRowListProps, IRowListSlots } from "~/interfaces/row-list.interface";
  import { EMBEDDED_SVG_SUFFIX } from "~/consts/doc-extract.const";
  import { ROW_LIST_FOLD_MIN } from "~/consts/reference-row.const";
  import { referenceTypePath } from "~/utils/reference-row.util";

  const props = withDefaults(defineProps<IRowListProps>(), {
    items: () => [],
    rowPrefix: 'prop-row',
    foldUndocumented: false,
    silentUndocumented: false,
  })

  defineEmits<IRowListEmits>()

  defineSlots<IRowListSlots>()

  const { t, tn } = useT()
  const { localeHref } = useLocaleHref()

  // One decomposed view per row, computed once per render — avoids
  // re-narrowing `item.type` (IComponentTypeRef | string | undefined)
  // repeatedly inside the template, which vue-tsc cannot track through a
  // custom type-predicate across `&&` chains in template expressions.
  const svgSuffix = computed(() => ` ${t('reference.row_list.embedded_svg', '(embedded SVG)')}`)
  const viewItems = computed(() => props.items.map((row, index) => {
    // A value row carries the "(embedded SVG)" mark in its label: translated for display, never copied.
    const item = row.label?.includes(EMBEDDED_SVG_SUFFIX) ? { ...row, label: row.label.replace(EMBEDDED_SVG_SUFFIX, svgSuffix.value) } : row
    const isTypeRef = !!item.type && typeof item.type === 'object'
    const suffix = item.label ? item.label.replace(/[^a-z0-9]/gi, '-') : String(index)
    const typeKind = isTypeRef ? (item.type as { kind: string }).kind : 'primitive'
    const typeSlug = isTypeRef ? (item.type as { slug: string }).slug : ''
    return {
      item,
      isTypeRef,
      typeLabel: !item.type ? '' : (isTypeRef ? (item.type as { label: string }).label : (item.type as string)),
      typeSlug,
      typeKind,
      typeHref: referenceTypePath(typeKind, typeSlug) ? localeHref(referenceTypePath(typeKind, typeSlug)) : '',
      dataCy: `${props.rowPrefix}-${suffix}`,
      hasDefault: !!item.value && item.value !== 'undefined',
      defaultText: String(item.value ?? '').replace(EMBEDDED_SVG_SUFFIX, svgSuffix.value),
      // Sans texte, la ligne le dit (§5.4) plutôt que de laisser une description vide.
      description: ((item.descriptionKey ? t(item.descriptionKey, item.descriptionFallback) : item.descriptionFallback) ?? '').trim(),
      copyValue: props.copyValue ? props.copyValue(row) : row.label?.replace(EMBEDDED_SVG_SUFFIX, ''),
    }
  }))

  // Des lignes sans description, en nombre, se replient en une seule ligne qui les nomme
  // toutes (§4.2) : rien n'est caché, mais « Pas encore documenté » ne se répète plus.
  const foldedItems = computed(() => {
    const undocumented = props.foldUndocumented ? viewItems.value.filter(view => !view.description) : []

    return undocumented.length >= ROW_LIST_FOLD_MIN ? undocumented : []
  })
  const shownItems = computed(() => foldedItems.value.length ? viewItems.value.filter(view => view.description) : viewItems.value)

  const RowListStyles = computed(() => {
    return [
      props.style,
    ] as StyleValue
  })
  const RowListClasses = computed(() => {
    return [
      'prop-list',
      props.class
    ]
  })
</script>

<style scoped lang="scss">
  /* ── PROP-LIST — une grille alignée nom | type | défaut, la description dessous (§4.2) */
  .prop-list {
    container-type: inline-size;
    border: 1px solid var(--origam-color__border---default);
    border-radius: var(--origam-radius---lg, 8px);
    overflow: hidden;

    &__list {
      margin: 0;
      padding: 0;
    }

    &__item {
      padding: var(--origam-space---3, 0.75rem) var(--origam-space---4, 1rem);
      border-block-end: 1px solid var(--origam-color__border---subtle);
      display: flex;
      flex-direction: column;
      gap: var(--origam-space---1, 0.25rem);
      transition: background 100ms;

      &:last-child {
        border-block-end: none;
      }

      &:hover {
        background: var(--origam-color__action--primary---bgSubtle);

        .prop-list__copy-icon {
          opacity: 1;
        }
      }

      /* La grille : trois pistes fixes, donc une colonne de types et une de défauts qu'on parcourt d'un coup d'œil. */
      &--row {
        display: grid;
        grid-template-columns: minmax(10rem, 14rem) minmax(0, 1fr) auto;
        column-gap: var(--origam-space---3, 0.75rem);
        row-gap: var(--origam-space---1, 0.25rem);
        align-items: center;

        > .prop-list__dt { grid-column: 1; grid-row: 1; }
        > .prop-list__ty { grid-column: 2; grid-row: 1; }
        > .prop-list__df { grid-column: 3; grid-row: 1; }
        > .prop-list__dd { grid-column: 2 / -1; grid-row: 2; }
      }

      /* Sans type (valeur d'enum, argument, retour) la description n'a pas de colonne type à aligner : elle retrouve la pleine largeur. */
      &--typeless > .prop-list__dd {
        grid-column: 1 / -1;
      }
    }

    &__dt {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: var(--origam-space---2, 0.5rem);
      min-block-size: 1.75rem;
      min-inline-size: 0;
    }

    &__ty,
    &__df {
      margin: 0;
      min-inline-size: 0;
    }

    &__df {
      justify-self: end;
      white-space: nowrap;
    }

    &__name-btn {
      display: inline-flex;
      align-items: center;
      padding: 0;
      gap: var(--origam-space---1, 0.25rem);
      --origam-btn---font-size: var(--origam-font__size---md, 0.875rem);
      font-weight: 600;
      color: var(--origam-color__text---primary);
      min-inline-size: 0;
    }

    &__name-mono {
      font-family: var(--origam-font__family---mono, monospace);
      font-size: var(--origam-font__size---md, 0.875rem);
      font-weight: 600;
      color: var(--origam-color__text---primary);
      overflow-wrap: break-word;
    }

    &__copy-icon {
      opacity: 0.6;
      transition: opacity 100ms;
      color: var(--origam-color__text---tertiary);
    }

    &__required-badge {
      flex-shrink: 0;
    }

    &__type-link {
      text-decoration: none;
      color: inherit;
      display: inline-flex;
    }

    &__type-chip {
      font-family: var(--origam-font__family---mono, monospace);
      font-size: 0.65rem;
      white-space: normal;
      height: auto;
      padding-block: 1px;
      line-height: 1.3;

      &--primitive {
        color: var(--origam-color__text---secondary);
      }
    }

    &__default {
      font-family: var(--origam-font__family---mono, monospace);
      font-size: var(--origam-font__size---sm, 0.75rem);
      color: var(--origam-color__text---tertiary);
      overflow-wrap: anywhere;
    }

    &__default-label {
      font-family: inherit;
      font-size: 0.65rem;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--origam-color__text---secondary);
    }

    &__dd {
      max-inline-size: 72ch;
      margin: 0;
      font-size: var(--origam-font__size---md, 0.875rem);
      line-height: 1.6;
      color: var(--origam-color__text---secondary);
      padding-inline-start: 0;
    }

    &__undocumented {
      font-style: italic;
      color: var(--origam-color__text---secondary);
    }

    &__fold {
      border-block-start: 1px solid var(--origam-color__border---subtle);
    }

    &__fold-names {
      display: flex;
      flex-wrap: wrap;
      gap: var(--origam-space---1, 0.25rem);
    }

    &__fold-name {
      font-family: var(--origam-font__family---mono, monospace);
    }

    &__slot-props-code,
    &__cssvar-name-code,
    &__exposed-type-code {
      display: inline-flex;
      max-inline-size: 100%;
    }
  }

  /* Étroit : nom et défaut sur la première ligne, type puis description dessous. */
  @container (max-width: 520px) {
    .prop-list__item--row {
      grid-template-columns: minmax(0, 1fr) auto;

      > .prop-list__dt { grid-column: 1; grid-row: 1; }
      > .prop-list__df { grid-column: 2; grid-row: 1; }
      > .prop-list__ty { grid-column: 1 / -1; grid-row: 2; }
      > .prop-list__dd { grid-column: 1 / -1; grid-row: 3; }

      &.prop-list__item--typeless > .prop-list__dd { grid-row: 2; }
    }
  }
</style>

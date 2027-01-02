<template>
  <section
    :id="anchor"
    class="composable-symbol"
    :aria-labelledby="titleId"
    :data-cy="`composable-symbol-${symbol.name}`"
  >
    <origam-title
      :id="titleId"
      tag="h3"
      class="composable-symbol__title"
    >
      {{ symbol.name }}
    </origam-title>

    <p
      v-if="symbol.description"
      class="composable-symbol__desc"
    >
      <inline-code-text :text="symbol.description" />
    </p>

    <origam-code
      v-if="symbol.signature"
      :code="symbol.signature"
      lang="ts"
      copyable
      class="composable-symbol__signature"
    />

    <template v-if="hasParams">
      <origam-title
        tag="h4"
        class="composable-symbol__subtitle"
      >
        {{ t('composables.detail.symbols.params', 'Parameters') }}
      </origam-title>
      <row-list
        :items="symbol.params"
        :row-prefix="`symbol-${symbol.name}-param`"
      />
    </template>

    <template v-if="hasReturns">
      <origam-title
        tag="h4"
        class="composable-symbol__subtitle"
      >
        {{ t('composables.detail.symbols.returns', 'Returns') }}
      </origam-title>
      <row-list
        :items="symbol.returns"
        :row-prefix="`symbol-${symbol.name}-return`"
      />
    </template>

    <template v-if="hasExamples">
      <origam-title
        tag="h4"
        class="composable-symbol__subtitle"
      >
        {{ t('composables.detail.symbols.examples', 'Examples') }}
      </origam-title>
      <origam-code
        v-for="(example, index) in symbol.examples"
        :key="index"
        :code="example.code"
        :lang="example.lang"
        copyable
        line-numbers
        class="composable-symbol__example"
        :data-cy="`composable-symbol-${symbol.name}-example`"
      />
    </template>

    <template v-if="hasUsedBy">
      <origam-title
        tag="h4"
        class="composable-symbol__subtitle"
      >
        {{ t('composables.detail.symbols.used_by', 'Used by') }}
      </origam-title>
      <catalog-used-by
        :entries="usedByEntries"
        :prefix="`composable-symbol-${symbol.name}`"
      />
    </template>
  </section>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { useT } from '~/composables/useT'
  import { useLocaleHref } from '~/composables/useLocaleHref'
  import type { IComposableSymbolProps } from '~/interfaces/composable-symbol.interface'

  const props = defineProps<IComposableSymbolProps>()

  defineEmits([])

  defineSlots<Record<string, never>>()

  const { t } = useT()
  const { localeHref } = useLocaleHref()

/*********************************************************
 * Anchors & presence
 *
 * @description
 * `#symbol-{name}` is the stable anchor of the section; the heading is its accessible name.
 * A block with nothing to say is not rendered.
 ********************************************************/
  const anchor = computed(() => `symbol-${props.symbol.name}`)
  const titleId = computed(() => `symbol-${props.symbol.name}-title`)
  const hasParams = computed(() => props.symbol.params.length > 0)
  const hasReturns = computed(() => props.symbol.returns.length > 0)
  const hasExamples = computed(() => props.symbol.examples.length > 0)
  const hasUsedBy = computed(() => props.symbol.usedBy.length > 0)

/*********************************************************
 * Used by
 *
 * @description
 * The consumers of THIS symbol, read from the code, linked to their page.
 ********************************************************/
  const usedByEntries = computed(() => props.symbol.usedBy.map(ref => ({
    key: `${ref.kind}-${ref.slug}`,
    name: ref.name,
    to: localeHref(ref.kind === 'composable' ? `/composables/${ref.slug}` : `/components/${ref.slug}`),
    context: ref.kind === 'composable' ? t('composables.detail.used_by.kind_composable', 'composable') : t('composables.detail.used_by.kind_component', 'component'),
  })))

/*********************************************************
 * Expose
 *
 * @description
 * Nothing to drive from outside.
 ********************************************************/
  defineExpose({})
</script>

<style scoped lang="scss">
  .composable-symbol {
    display: flex;
    flex-direction: column;
    gap: var(--origam-space---3, 0.75rem);
    padding-block: var(--origam-space---6, 1.5rem);
    border-block-end: 1px solid var(--origam-color__border---default);

    &:last-child {
      border-block-end: none;
    }

    &__title {
      display: block;
      margin: 0;
      font-family: var(--origam-font__family---mono, monospace);
      font-size: var(--origam-font__size---xl, 1.125rem);
      font-weight: var(--origam-font__weight---semibold, 600);
      color: var(--origam-color__text---primary);
      scroll-margin-block-start: var(--origam-space---24, 6rem);
    }

    &__subtitle {
      display: block;
      margin: var(--origam-space---2, 0.5rem) 0 0;
      font-size: var(--origam-font__size---md, 0.875rem);
      font-weight: var(--origam-font__weight---semibold, 600);
      color: var(--origam-color__text---tertiary);
    }

    &__desc {
      margin: 0;
      line-height: 1.6;
      color: var(--origam-color__text---secondary);
    }
  }
</style>

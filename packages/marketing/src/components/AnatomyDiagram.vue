<template>
  <div
    class="anatomy-diagram"
    :role="role"
    :tabindex="tabindex"
    :aria-label="regionLabel"
  >
    <svg
      :viewBox="viewBox"
      xmlns="http://www.w3.org/2000/svg"
      :role="svgRole"
      :aria-labelledby="labelledby"
      class="anatomy-diagram__svg"
    >
      <title
        v-if="title"
        :id="titleId"
      >{{ title }}</title>
      <desc
        v-if="title"
        :id="descId"
      >{{ desc }}</desc>
      <g v-html="markup" />
    </svg>
  </div>
</template>

<script setup lang="ts">
  import { computed, useId } from 'vue'

  import { useT } from '~/composables/useT'

  import type { IAnatomyDiagramProps } from '~/interfaces/anatomy-diagram.interface'

  import { anatomyTagMarkers } from '~/utils/anatomy-slot.util'

  /*********************************************************
   * Global
   *
   * @description
   * Schéma d'anatomie d'une fiche. Sous sa largeur de lecture, il défile au lieu de rétrécir.
   * `decorative` : la figure parente le masque aux lecteurs d'écran, il sort aussi du parcours clavier.
   ********************************************************/
  const props = withDefaults(defineProps<IAnatomyDiagramProps>(), {
    viewBox: '0 0 700 260',
    legend: () => [],
    title: undefined,
    desc: undefined,
    decorative: false
  })

  defineSlots<Record<string, never>>()

  const { t } = useT()

  /*********************************************************
   * Markup
   ********************************************************/
  const markup = computed(() => anatomyTagMarkers(props.svg, props.legend))

  /*********************************************************
   * Accessibility
   ********************************************************/
  const uid = useId()
  const titleId = `anat-title-${uid}`
  const descId = `anat-desc-${uid}`
  const labelledby = computed(() => (props.title ? `${titleId} ${descId}` : undefined))
  const role = computed(() => (props.decorative ? undefined : 'region'))
  const tabindex = computed(() => (props.decorative ? -1 : 0))
  const svgRole = computed(() => (props.decorative ? undefined : 'img'))
  const regionLabel = computed(() => (props.decorative
    ? undefined
    : t('components.detail.anatomy.scroll_label', 'Anatomy diagram, scrolls horizontally')))

  /*********************************************************
   * Expose
   ********************************************************/
  defineExpose({})
</script>

<style scoped lang="scss">
  .anatomy-diagram {
    overflow-x: auto;
    max-inline-size: 100%;

    &:focus-visible {
      outline: 2px solid var(--origam-color__action--primary---bg);
      outline-offset: 2px;
    }

    &__svg {
      display: block;
      inline-size: 100%;
      min-inline-size: 43.75rem;
      max-inline-size: 43.75rem;
      margin-inline: auto;
      font-family: var(--origam-font__family---mono, monospace);

      :deep(.anatomy-marker) {
        fill: var(--origam-color__action--primary---bg);
      }

      :deep(.anatomy-marker-num) {
        fill: var(--origam-color__action--primary---fg);
      }
    }
  }
</style>

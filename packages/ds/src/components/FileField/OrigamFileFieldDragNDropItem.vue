<template>
  <div
      :id="id"
      :class="dragNDropItemClasses"
      :style="dragNDropItemStyles"
  >
    <slot>
      <origam-icon
          :icon="fileIcon"
          class="origam-file-field-dragndrop-item__icon"
      />
      <div class="origam-file-field-dragndrop-item__content">
        <div
            class="origam-file-field-dragndrop-item__name"
            :style="typographyStyles"
        >
          {{ file.name }}
        </div>
        <div
            v-if="hasSize"
            class="origam-file-field-dragndrop-item__meta"
        >
          {{ humanReadableFileSize(file.size, base) }}
        </div>
        <origam-progress
            v-if="hasProgress"
            class="origam-file-field-dragndrop-item__progress"
            :model-value="progress"
            :color="color"
            height="4"
            rounded
        />
      </div>
      <div class="origam-file-field-dragndrop-item__actions">
        <origam-btn
            v-if="downloadable"
            :aria-label="downloadAriaLabel"
            :icon="downloadIcon"
            rounded="var(--origam-btn---border-radius-icon, 50%)"
            data-cy="file-field-item-download"
            elevation="none"
            size="small"
            :disabled="disabled"
            @click.stop.prevent="handleDownload"
        />
        <origam-btn
            :aria-label="removeAriaLabel"
            :icon="removeIcon"
            rounded="var(--origam-btn---border-radius-icon, 50%)"
            elevation="none"
            size="small"
            :disabled="disabled || readonly"
            @click.stop.prevent="handleRemove"
        />
      </div>
    </slot>
  </div>
</template>

<script
    lang="ts"
    setup
>
  import {
      FILE_FIELD_CLOSE_ICON,
      FILE_FIELD_DOWNLOAD_ICON,
      FILE_FIELD_FILE_ICON
  } from '../../consts/FileField/file-field.const'
  import { computed, StyleValue } from 'vue'

  import OrigamBtn from '../Btn/OrigamBtn.vue'
  import OrigamIcon from '../Icon/OrigamIcon.vue'
  import OrigamProgress from '../Progress/OrigamProgress.vue'
  import { useLocale } from '../../composables/Commons/locale.composable'
  import { useProps } from '../../composables/Commons/props.composable'
  import { useStyle } from '../../composables/Commons/style.composable'
  import { useTypography } from '../../composables/Commons/typography.composable'
  import type { IFileFieldDragNDropItemProps, IFileFieldDragNDropItemSlots, IFileFieldDragNDropItemEmits } from '../../interfaces/FileField/file-field-dragndrop-item.interface'

  import { humanReadableFileSize } from '../../utils/Commons/commons.util'

  /*********************************************************
   * Global
   *
   * @description
   * Props for the `IFileFieldDragNDropItemProps` interface used in the component.
   *    Contains default values provided via the `withDefaults` utility.
   * Emits an event. The `defineEmits` function can be used in Vue 3 to declare emitted events.
   *    This variable serves as a declaration point for all events that the component can emit.
   * Slots for the component.
   ********************************************************/
  const props = withDefaults(defineProps<IFileFieldDragNDropItemProps>(), {
    fileIcon: FILE_FIELD_FILE_ICON,
    removeIcon: FILE_FIELD_CLOSE_ICON,
    downloadIcon: FILE_FIELD_DOWNLOAD_ICON,
  })
  const emits = defineEmits<IFileFieldDragNDropItemEmits>()

  defineSlots<IFileFieldDragNDropItemSlots>()

  const { t } = useLocale()

  /*********************************************************
   * Events
   *
   * @description
   * Handlers for remove actions.
   ********************************************************/

  /*********************************************************
   * Event handlers
   ********************************************************/

  const handleRemove = () => {
    emits('click:remove', { file: props.file, index: props.index })
  }

  const handleDownload = () => {
    emits('click:download', { file: props.file, index: props.index })
  }

  /*********************************************************
   * Computed
   *
   * @description
   * Progress and file size helpers.
   ********************************************************/
  const base = computed(() => {
    return typeof props.showSize !== 'boolean' ? props.showSize : undefined
  })
  /*********************************************************
   * hasSize
   *
   * @description
   * #418 — `showSize` accepts `boolean | 1000 | 1024`. `false` must hide
   * the size line entirely; only the numeric bases pick a unit system.
   * Nothing previously gated the render on this, so `false` and `true`
   * produced the same visible text.
   ********************************************************/
  const hasSize = computed(() => {
    return props.showSize !== false
  })
  const hasProgress = computed(() => {
    return typeof props.progress === 'number'
  })
  const removeAriaLabel = computed(() => {
    return t('origam.file_field.remove_aria_label', props.file.name)
  })
  const downloadAriaLabel = computed(() => {
    return t('origam.file_field.download_aria_label', props.file.name)
  })

  /*********************************************************
   * Class & Style
   *
   * @description
   * dragNDropItemClasses is a computed property that returns an array of classes for the component.
   * dragNDropItemStyles is a computed property that returns an array of styles for the component.
   ********************************************************/
  const dragNDropItemStyles = computed(() => {
    return [
      props.style
    ] as StyleValue
  })
  const dragNDropItemClasses = computed(() => {
    return [
      'origam-file-field-dragndrop-item',
      props.class
    ]
  })

  /*********************************************************
   * Expose
   *
   * @description
   * Exposes functions and components to the world.
   *    filterProps is a function that filters out props that are not defined in the `IFileFieldDragNDropItemProps` interface.
   ********************************************************/
  // BEM-child surface: vars are read by .origam-file-field-dragndrop-item__name
  // (font-size / font-weight). Bound directly on that element, not the root.
  const { typographyStyles } = useTypography(props, 'file-field-dragndrop-item__name')

  const { filterProps } = useProps<IFileFieldDragNDropItemProps>(props)
	const {id, css, load, isLoaded, unload} = useStyle(dragNDropItemStyles, () => props.id)


  defineExpose({ filterProps,
		css,
		id,
		load,
		unload,
		isLoaded
	})
</script>

<style
    lang="scss"
    scoped
>
  .origam-file-field-dragndrop-item {
    @at-root :global(#{&}) {
    	align-items: center;
	    display: flex;
	    gap: var(--origam-file-field-dragndrop-item---gap, 12px);
	    width: 100%;
	    z-index: 2;
    }

    &__icon {
      color: var(--origam-file-field-dragndrop-item__icon---color, var(--origam-color__text---secondary));
      flex-shrink: 0;
    }

    &__content {
      @at-root :global(#{&}) {
      	display: flex;
	      flex-direction: column;
	      flex-grow: 1;
	      gap: var(--origam-file-field-dragndrop-item---content-gap, 4px);
	      min-width: 0;
      }
    }

    &__name {
      @at-root :global(#{&}) {
      	font-size: var(--origam-file-field-dragndrop-item__name---font-size, 0.875rem);
	      font-weight: var(--origam-file-field-dragndrop-item__name---font-weight, 500);
	      overflow: hidden;
	      text-overflow: ellipsis;
	      white-space: nowrap;
      }
    }

    &__meta {
      @at-root :global(#{&}) {
      	color: var(--origam-file-field-dragndrop-item__meta---color, var(--origam-color__text---secondary));
	      font-size: var(--origam-file-field-dragndrop-item__meta---font-size, 0.75rem);
      }
    }

    &__progress {
      margin-top: var(--origam-file-field-dragndrop-item__progress---margin-top, 4px);
    }

    &__actions {
      @at-root :global(#{&}) {
      	align-items: center;
	      display: flex;
	      flex-shrink: 0;
	      gap: var(--origam-file-field-dragndrop-item---actions-gap, 4px);
      }
    }
  }
</style>

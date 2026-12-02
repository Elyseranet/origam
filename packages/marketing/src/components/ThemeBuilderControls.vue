<template>
  <aside
    class="tb-panel"
    :aria-label="t('theming.controls.panel_label', 'Component controls')"
    data-cy="theming-controls-panel"
  >
    <header
      v-if="isThemeScope"
      class="tb-panel__head tb-panel__head--theme"
    >
      <span class="tb-panel__head-title">{{ activeGroupLabel }}</span>
      <origam-btn-toggle
        :model-value="activeMode"
        mandatory
        divided
        variant="outlined"
        color="primary"
        size="x-small"
        :aria-label="t('theming.scope.mode_label', 'Mode being edited')"
        data-cy="theming-theme-mode-toggle"
        @update:model-value="onMode($event)"
      >
        <origam-btn
          value="light"
          data-cy="theming-theme-mode-light"
        >
          {{ t('theming.mode.light', 'Light') }}
        </origam-btn>
        <origam-btn
          value="dark"
          data-cy="theming-theme-mode-dark"
        >
          {{ t('theming.mode.dark', 'Dark') }}
        </origam-btn>
      </origam-btn-toggle>
    </header>

    <header v-else class="tb-panel__head">
      <origam-icon
        :icon="entry.icon"
        size="small"
        class="tb-panel__head-icon"
      />
      <span class="tb-panel__head-title">{{ entry.name }}</span>
      <origam-btn
        variant="text"
        size="x-small"
        density="compact"
        prepend-icon="mdi-restore"
        class="tb-panel__head-reset"
        data-cy="theming-reset-component"
        @click="onResetComponent"
      >
        {{ resetLabel }}
      </origam-btn>
    </header>

    <nav
      v-if="!isThemeScope"
      class="tb-panel__tabs"
      :aria-label="t('theming.controls.tabs_label', 'Controls view')"
    >
      <button
        type="button"
        class="tb-panel__tab"
        :class="{ 'tb-panel__tab--active': tab === 'props' }"
        :aria-pressed="tab === 'props'"
        data-cy="theming-tab-props"
        @click="tab = 'props'"
      >
        <span class="tb-panel__tab-label">{{ t('theming.controls.tab_props', 'Props') }}</span>
        <small class="tb-panel__tab-count">{{ propsCountLabel }}</small>
      </button>
      <button
        type="button"
        class="tb-panel__tab"
        :class="{ 'tb-panel__tab--active': tab === 'tokens' }"
        :aria-pressed="tab === 'tokens'"
        data-cy="theming-tab-tokens"
        @click="tab = 'tokens'"
      >
        <span class="tb-panel__tab-label">{{ t('theming.controls.tab_component_tokens', 'Tokens') }}</span>
        <small class="tb-panel__tab-count">{{ tokensCountLabel }}</small>
      </button>
    </nav>

    <div
      class="tb-panel__scroll"
      data-cy="theming-controls-scroll"
    >
      <form
        v-if="!isThemeScope"
        v-show="tab === 'props'"
        class="tb-panel__form"
        data-cy="theming-props-form"
        @submit.prevent
      >
        <p
          v-if="entry.propGroups.length === 0"
          class="tb-panel__empty"
        >
          {{ t('theming.controls.no_props', 'This component exposes no themable props.') }}
        </p>

        <details
          v-for="group in entry.propGroups"
          :key="group.meta.id"
          class="tb-group"
          :open="!isCollapsed(`p-${group.meta.id}`)"
          :data-cy="`theming-prop-group-${group.meta.id}`"
        >
          <summary
            class="tb-group__summary"
            @click.prevent="toggleGroup(`p-${group.meta.id}`)"
          >
            <span class="tb-group__label">{{ groupLabel(group.meta.labelKey, group.meta.labelFallback) }}</span>
            <span
              v-if="groupEditCount(entry.slug, groupPropNames(group.controls))"
              class="tb-group__dot"
              :aria-label="t('theming.controls.edited', 'Edited')"
            />
            <span class="tb-group__count">{{ group.controls.length }}</span>
            <origam-icon
              icon="mdi-chevron-down"
              size="x-small"
              class="tb-group__chevron"
            />
          </summary>

          <div class="tb-group__body">
            <div
              v-for="ctrl in group.controls"
              :key="ctrl.prop"
              class="tb-row"
              :class="{ 'tb-row--edited': isControlEdited(ctrl) }"
              :data-cy="`theming-prop-${ctrl.prop}`"
            >
              <origam-btn
                variant="text"
                size="x-small"
                density="compact"
                :disabled="!isControlEdited(ctrl)"
                :icon="MDI_ICONS.RESTORE"
                class="tb-row__reset"
                :aria-label="t('theming.controls.reset_prop', 'Reset {label}', { label: ctrl.label })"
                :data-cy="`theming-prop-${ctrl.prop}-reset`"
                @click="onResetControl(ctrl)"
              />

              <code class="tb-row__code">{{ ctrl.prop }}</code>

              <div class="tb-row__control">
                <div
                  v-if="ctrl.kind === 'color-intent'"
                  class="tb-row__rich"
                >
                  <theme-builder-color-field
                    :model-value="richValue(ctrl.prop)"
                    :label="ctrl.label"
                    :data-cy="`theming-prop-${ctrl.prop}`"
                    @update:model-value="onProp(ctrl.prop, $event)"
                  />
                </div>

                <div
                  v-else-if="ctrl.kind === 'rounded'"
                  class="tb-row__rich"
                >
                  <theme-builder-rounded-field
                    :model-value="richValue(ctrl.prop)"
                    :label="ctrl.label"
                    :data-cy="`theming-prop-${ctrl.prop}`"
                    @update:model-value="onProp(ctrl.prop, $event)"
                  />
                </div>

                <div
                  v-else-if="ctrl.kind === 'elevation'"
                  class="tb-row__rich"
                >
                  <theme-builder-elevation-field
                    :model-value="richValue(ctrl.prop)"
                    :label="ctrl.label"
                    :data-cy="`theming-prop-${ctrl.prop}`"
                    @update:model-value="onProp(ctrl.prop, $event)"
                  />
                </div>

                <div
                  v-else-if="ctrl.kind === 'border'"
                  class="tb-row__rich"
                >
                  <theme-builder-border-field
                    :width-value="richValue('border')"
                    :style-value="ctrl.props.includes('borderStyle') ? propValue(entry.slug, 'borderStyle') : undefined"
                    :color-value="ctrl.props.includes('borderColor') ? propValue(entry.slug, 'borderColor') : undefined"
                    :top-width-value="ctrl.props.includes('borderTop') ? propValue(entry.slug, 'borderTop') : undefined"
                    :right-width-value="ctrl.props.includes('borderRight') ? propValue(entry.slug, 'borderRight') : undefined"
                    :bottom-width-value="ctrl.props.includes('borderBottom') ? propValue(entry.slug, 'borderBottom') : undefined"
                    :left-width-value="ctrl.props.includes('borderLeft') ? propValue(entry.slug, 'borderLeft') : undefined"
                    :top-color-value="ctrl.props.includes('borderTopColor') ? propValue(entry.slug, 'borderTopColor') : undefined"
                    :right-color-value="ctrl.props.includes('borderRightColor') ? propValue(entry.slug, 'borderRightColor') : undefined"
                    :bottom-color-value="ctrl.props.includes('borderBottomColor') ? propValue(entry.slug, 'borderBottomColor') : undefined"
                    :left-color-value="ctrl.props.includes('borderLeftColor') ? propValue(entry.slug, 'borderLeftColor') : undefined"
                    :label="ctrl.label"
                    :data-cy="`theming-prop-${ctrl.prop}`"
                    @update:width="onProp('border', $event)"
                    @update:style="onProp('borderStyle', $event)"
                    @update:color="onProp('borderColor', $event)"
                    @update:side-width="onBorderSideWidth"
                    @update:side-color="onBorderSideColor"
                  />
                </div>

                <div
                  v-else-if="ctrl.kind === 'box-model'"
                  class="tb-row__rich"
                >
                  <theme-builder-box-model-field
                    :model-value="richValue(ctrl.prop)"
                    :axis="ctrl.boxModelAxis ?? 'padding'"
                    :label="ctrl.label"
                    :data-cy="`theming-prop-${ctrl.prop}`"
                    @update:model-value="onProp(ctrl.prop, $event)"
                  />
                </div>

                <origam-select
                  v-else-if="ctrl.kind === 'select'"
                  :model-value="selectValue(ctrl.prop)"
                  :items="selectItems(ctrl)"
                  :label="ctrl.label"
                  variant="outlined"
                  density="compact"
                  hide-details
                  class="tb-row__select"
                  @update:model-value="onSelect(ctrl.prop, $event)"
                />

                <origam-select
                  v-else-if="ctrl.kind === 'switch'"
                  :model-value="selectValue(ctrl.prop)"
                  :items="triStateItems"
                  :label="ctrl.label"
                  variant="outlined"
                  density="compact"
                  hide-details
                  class="tb-row__select"
                  @update:model-value="onTriState(ctrl.prop, $event)"
                />

                <origam-number-field
                  v-else-if="ctrl.kind === 'number'"
                  :model-value="numberValue(ctrl.prop)"
                  :label="ctrl.label"
                  variant="outlined"
                  density="compact"
                  hide-details
                  class="tb-row__input"
                  @update:model-value="onNumber(ctrl.prop, $event)"
                />

                <origam-color-picker-field
                  v-else-if="ctrl.kind === 'color'"
                  :model-value="textValue(ctrl.prop)"
                  :label="ctrl.label"
                  variant="outlined"
                  density="compact"
                  hide-details
                  class="tb-row__input"
                  @update:model-value="onColorField(ctrl.prop, $event)"
                />

                <origam-text-field
                  v-else
                  :model-value="textValue(ctrl.prop)"
                  :label="ctrl.label"
                  variant="outlined"
                  density="compact"
                  hide-details
                  class="tb-row__input"
                  @update:model-value="onText(ctrl.prop, $event)"
                />
              </div>
            </div>
          </div>
        </details>
      </form>

      <div
        v-if="!isThemeScope"
        v-show="tab === 'tokens'"
        class="tb-panel__form"
        data-cy="theming-tokens-form"
      >
        <p
          v-if="entry.tokenGroups.length === 0"
          class="tb-panel__empty"
          data-cy="theming-tokens-empty"
        >
          {{ t('theming.controls.no_tokens', 'No editable CSS tokens registered for this component yet.') }}
        </p>

        <details
          v-for="group in entry.tokenGroups"
          :key="group.meta.id"
          class="tb-group"
          :open="!isCollapsed(`t-${group.meta.id}`)"
          :data-cy="`theming-token-group-${group.meta.id}`"
        >
          <summary
            class="tb-group__summary"
            @click.prevent="toggleGroup(`t-${group.meta.id}`)"
          >
            <span class="tb-group__label">{{ groupLabel(group.meta.labelKey, group.meta.labelFallback) }}</span>
            <span
              v-if="tokenGroupEditCount(activeMode, tokenCssVars(group.tokens))"
              class="tb-group__dot"
              :aria-label="t('theming.controls.edited', 'Edited')"
            />
            <span class="tb-group__count">{{ group.tokens.length }}</span>
            <origam-icon
              icon="mdi-chevron-down"
              size="x-small"
              class="tb-group__chevron"
            />
          </summary>

          <div class="tb-group__body">
            <div
              v-for="tk in group.tokens"
              :key="tk.cssVar"
              class="tb-row tb-row--token"
              :class="{ 'tb-row--edited': isTokenEdited(activeMode, tk.cssVar) }"
              :data-cy="`theming-token-${tk.cssVar}`"
            >
              <span
                class="tb-row__var"
                :title="tk.cssVar"
              >
                <b class="tb-row__path">{{ breakable(tokenPath(tk.cssVar)) }}</b>
                <small class="tb-row__meaning">{{ humanizeSegment(tk.label.replaceAll('-', ' ')) }}</small>
              </span>

              <div class="tb-row__control">
                <origam-color-picker-field
                  v-if="tk.kind === 'color'"
                  :model-value="tokenValue(activeMode, tk.cssVar)"
                  :label="tk.label"
                  variant="outlined"
                  density="compact"
                  hide-details
                  class="tb-row__input"
                  @update:model-value="onTokenField(tk.cssVar, $event)"
                />

                <origam-text-field
                  v-else
                  :model-value="tokenValue(activeMode, tk.cssVar)"
                  :label="tk.label"
                  variant="outlined"
                  density="compact"
                  hide-details
                  class="tb-row__input"
                  @update:model-value="onTokenField(tk.cssVar, $event)"
                />
              </div>
            </div>
          </div>
        </details>
      </div>

      <div
        v-else
        class="tb-panel__form tb-panel__form--theme"
        data-cy="theming-theme-form"
      >
        <p class="tb-panel__intro">
          {{ tn('theming.scope.group_vars', activeGroupVars.length, { one: '{count} variable · read by every component', other: '{count} variables · read by every component' }) }}
        </p>

        <div class="tb-group__body">
          <div
            v-for="tv in activeGroupVars"
            :key="tv.cssVar"
            class="tb-row tb-row--token tb-row--theme"
            :class="{ 'tb-row--edited': isTokenEdited(activeMode, tv.cssVar) }"
            :data-cy="`theming-theme-var-${tv.path}`"
          >
            <span
              class="tb-row__var"
              :title="tv.cssVar"
            >
              <b class="tb-row__path">{{ breakable(tv.path) }}</b>
              <small class="tb-row__meaning">{{ themeVarMeaning(tv.segments) }}</small>
            </span>

            <div class="tb-row__control">
              <origam-color-picker-field
                v-if="tv.kind === 'color'"
                :model-value="tokenValue(activeMode, tv.cssVar)"
                :label="tv.path"
                variant="outlined"
                density="compact"
                hide-details
                class="tb-row__input"
                @update:model-value="onTokenField(tv.cssVar, $event)"
              />

              <origam-text-field
                v-else
                :model-value="tokenValue(activeMode, tv.cssVar)"
                :label="tv.path"
                variant="outlined"
                density="compact"
                hide-details
                class="tb-row__input"
                @update:model-value="onTokenField(tv.cssVar, $event)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
  import { computed, ref, watchEffect } from 'vue'
  import { MDI_ICONS } from 'origam/enums'

  import { useT } from '~/composables/useT'
  import { humanizeSegment, themeKeyPart, tokenPath } from '~/utils/theme-builder-vars.util'
  import { THEME_BUILDER_UNSET_VALUE } from '~/consts/theme-builder-controls.const'
  import type {
    IThemeBuilderControlsEmits,
    IThemeBuilderControlsProps,
    IThemeBuilderPropControl,
    IThemeBuilderToken,
  } from '~/interfaces/theme-builder.interface'
  import type { TThemeBuilderTab } from '~/types/theme-builder-controls.type'

  const props = withDefaults(defineProps<IThemeBuilderControlsProps>(), {
    scope: 'component',
    themeVarSections: () => [],
    activeThemeGroup: ''
  })

  const emit = defineEmits<IThemeBuilderControlsEmits>()

  const { t, tn } = useT()

  const tab = ref<TThemeBuilderTab>('props')

  /*********************************************************
   * Portée Thème (§6.2)
   *
   * @description
   * En portée « Thème » le panneau édite un groupe de variables globales (les
   * feuilles de `vars`) au lieu d'un composant. Le libellé d'une variable
   * garde son chemin sémantique en titre ; dessous, sa signification, composée
   * des segments traduits ; la variable CSS reste en infobulle.
   ********************************************************/
  const isThemeScope = computed(() => props.scope === 'theme')

  const activeGroup = computed(() => props.themeVarSections?.find(section => section.id === props.activeThemeGroup) ?? props.themeVarSections?.[0])
  const activeGroupVars = computed(() => activeGroup.value?.vars ?? [])
  const activeGroupLabel = computed(() => activeGroup.value ? t(`theming.theme_group.${ themeKeyPart(activeGroup.value.id) }`, humanizeSegment(activeGroup.value.id)) : '')

  const themeVarMeaning = (segments: readonly string[]): string => {
    const group = activeGroup.value
    const skip = group ? group.id.split('.').length : 0
    const own = segments.length > skip ? segments.slice(skip) : segments

    return own.map(seg => t(`theming.theme_part.${ themeKeyPart(seg) }`, humanizeSegment(seg))).join(' · ')
  }

  /** Autorise un retour à la ligne après chaque point d'un chemin, sans couper un mot. */
  const breakable = (path: string): string => path.replaceAll('.', '.\u200b')

  const onMode = (mode: unknown): void => {
    if (mode === 'light' || mode === 'dark') emit('update:activeMode', mode)
  }

  const propsCountLabel = computed(() => tn('theming.controls.count_props', props.entry.controls.length, { one: '{count} prop', other: '{count} props' }))
  const tokensCountLabel = computed(() => tn('theming.controls.count_tokens', props.entry.tokens.length, { one: '{count} token', other: '{count} tokens' }))

  const buildCollapsedSet = (): Set<string> => {
    const ids = new Set<string>()
    for (const g of props.entry.propGroups) ids.add(`p-${ g.meta.id }`)
    for (const g of props.entry.tokenGroups) ids.add(`t-${ g.meta.id }`)
    return ids
  }

  const collapsed = ref<Set<string>>(buildCollapsedSet())

  watchEffect(() => {
    collapsed.value = buildCollapsedSet()
  })

  const isCollapsed = (id: string): boolean => collapsed.value.has(id)

  const toggleGroup = (id: string): void => {
    const next = new Set(collapsed.value)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    collapsed.value = next
  }

  const groupLabel = (labelKey: string, fallback: string): string =>
    labelKey ? t(labelKey, fallback) : fallback

  /** Shared "none" option = undefined / prop not defined by the theme. */
  const unsetOption = computed(() => ({ title: t('theming.control.unset', 'none'), value: THEME_BUILDER_UNSET_VALUE }))

  /** Enum select: "none" first, then the real options. */
  const selectItems = (ctrl: IThemeBuilderPropControl) => [
    unsetOption.value,
    ...(ctrl.options ?? []).map(o => ({ title: o.label, value: o.value }))
  ]

  /** Tri-state boolean: "none" (undefined) / true / false. */
  const triStateItems = computed(() => [
    unsetOption.value,
    { title: t('theming.control.bool_true', 'True'), value: true },
    { title: t('theming.control.bool_false', 'False'), value: false }
  ])

  /**
   * A prop is "not defined" until the user edits it — the control then shows
   * "none" (`UNSET`) rather than pre-filling the DS default, so the panel
   * honestly reflects what the exported `component` block will contain
   * (PROPS-FIRST). Rich controls take a bare `undefined` (their native unset
   * input); the generic <select>/tri-state take the sentinel so an option can
   * render as selected.
   */
  const isEdited = (prop: string): boolean => props.isPropEdited(props.entry.slug, prop)

  /** Value fed to a generic <select> / tri-state (sentinel when unset). */
  const selectValue = (prop: string): unknown =>
    isEdited(prop) ? props.propValue(props.entry.slug, prop) : THEME_BUILDER_UNSET_VALUE

  /**
   * Value fed to a rich control (bare `undefined` when unset).
   *
   * NOT used for the border sub-props (`borderStyle`, `borderColor`, the 4
   * per-side widths and the 4 per-side colours): there, `undefined` is the
   * CAPABILITY signal — `ThemeBuilderBorderField` reads it to decide whether
   * the DS component exposes the per-side facet at all
   * (`hasSideWidthSupport` / `hasSideColorSupport`). Those props keep the raw
   * `propValue` path, which resolves to `''` for an undefined-but-supported
   * prop (verified: no component in the catalog declares a non-empty default
   * for any border sub-prop), and the field maps `''` to its own unset state.
   * Swapping them to `richValue` would collapse both meanings and silently
   * hide the per-side editors.
   */
  const richValue = (prop: string): unknown =>
    isEdited(prop) ? props.propValue(props.entry.slug, prop) : undefined

  /** Number field value — empty (undefined) until the prop is defined. */
  const numberValue = (prop: string): number | undefined =>
    isEdited(prop) ? propValueNum(prop) : undefined

  /** Text / hex field value — empty until the prop is defined. */
  const textValue = (prop: string): string =>
    isEdited(prop) ? propValueStr(prop) : ''

  const onSelect = (prop: string, value: unknown): void => {
    emit('set-prop', props.entry.slug, prop, value)
  }

  /** Tri-state boolean control: forwards `UNSET` sentinel or a real boolean. */
  const onTriState = (prop: string, value: unknown): void => {
    emit('set-prop', props.entry.slug, prop, value === THEME_BUILDER_UNSET_VALUE ? THEME_BUILDER_UNSET_VALUE : Boolean(value))
  }

  /** Empty text/number clears the prop (undefined → omitted from the theme). */
  const onText = (prop: string, value: unknown): void => {
    emit('set-prop', props.entry.slug, prop, value === '' || value === undefined ? THEME_BUILDER_UNSET_VALUE : value)
  }

  const onNumber = (prop: string, value: unknown): void => {
    emit('set-prop', props.entry.slug, prop, value === undefined || value === '' ? THEME_BUILDER_UNSET_VALUE : value)
  }

  const onColor = (prop: string, value: string): void => {
    emit('set-prop', props.entry.slug, prop, value)
  }

  /** `origam-color-picker-field` emits `unknown` (base Input v-model contract) — guard before forwarding. */
  const onColorField = (prop: string, value: unknown): void => {
    if (typeof value === 'string') onColor(prop, value)
  }

  /** Generic per-prop setter used by the rich multi-prop controls (round 2). */
  const onProp = (prop: string, value: unknown): void => {
    emit('set-prop', props.entry.slug, prop, value)
  }

  /** Border per-side width — maps 'top'/'right'/'bottom'/'left' to the real DS prop name. */
  const onBorderSideWidth = (side: 'top' | 'right' | 'bottom' | 'left', value: string | number | undefined): void => {
    const prop = `border${ side.charAt(0).toUpperCase() }${ side.slice(1) }`
    onProp(prop, value)
  }

  /** Border per-side colour — maps 'top'/'right'/'bottom'/'left' to the real DS prop name. */
  const onBorderSideColor = (side: 'top' | 'right' | 'bottom' | 'left', value: string | number | undefined): void => {
    const prop = `border${ side.charAt(0).toUpperCase() }${ side.slice(1) }Color`
    onProp(prop, value)
  }

  /** A rich control is "edited" when ANY of the real DS props it drives differs from the default. */
  const isControlEdited = (ctrl: IThemeBuilderPropControl): boolean =>
    ctrl.props.some(p => props.isPropEdited(props.entry.slug, p))

  /** Reset every real DS prop a rich control drives back to its DS default. */
  const onResetControl = (ctrl: IThemeBuilderPropControl): void => {
    for (const p of ctrl.props) {
      const defaultValue = ctrl.defaultValues?.[p] ?? (p === ctrl.prop ? ctrl.defaultValue : undefined)
      emit('set-prop', props.entry.slug, p, defaultValue)
    }
  }

  const onToken = (cssVar: string, value: string): void => {
    emit('set-token', props.activeMode, cssVar, value)
  }

  /** `origam-color-picker-field` emits `unknown` (base Input v-model contract) — guard before forwarding. */
  const onTokenField = (cssVar: string, value: unknown): void => {
    if (typeof value === 'string') onToken(cssVar, value)
  }

  const onResetComponent = (): void => {
    emit('reset-component', props.entry.slug)
  }

  const propValueStr = (prop: string): string => {
    const v = props.propValue(props.entry.slug, prop)
    return v === undefined || v === null ? '' : String(v)
  }

  const propValueNum = (prop: string): number | undefined => {
    const v = props.propValue(props.entry.slug, prop)
    return typeof v === 'number' ? v : undefined
  }

  const groupPropNames = (controls: IThemeBuilderPropControl[]): string[] =>
    controls.map(c => c.prop)

  const tokenCssVars = (tokens: IThemeBuilderToken[]): string[] =>
    tokens.map(tk => tk.cssVar)

  const resetLabel = computed(() => t('theming.controls.reset', 'reset'))
</script>

<style scoped lang="scss">
  .tb-panel {
    &__intro {
      margin: 0;
      padding: var(--origam-space---2) var(--origam-space---4) 0;
      font-size: var(--origam-font__size---sm, 0.75rem);
      color: var(--origam-color__text---secondary);
    }

    display: flex;
    flex-direction: column;
    min-height: 0;
    background-color: var(--origam-color__surface---default);
    border-inline-start: 1px solid var(--origam-color__border---subtle);
    --origam-field---font-size: 0.6875rem;
    --origam-field---padding-top: 0px;
    --origam-field---padding-bottom: 0px;
    --origam-field---padding-start: 8px;
    --origam-field---padding-end: 8px;
    --origam-field---border-radius: 4px;
    --origam-input---font-size: 0.6875rem;
    --origam-input__control---height-sm: 26px;
    --origam-select---min-width: 0;

    :deep(.origam-field) {
      font-size: 0.6875rem;
    }

    :deep(.origam-field__input) {
      min-height: 26px;
      padding-top: 4px;
      padding-bottom: 4px;
    }

    :deep(.origam-select__selection-text),
    :deep(.origam-input__control) {
      font-size: 0.6875rem;
    }

    :deep(.origam-field__label) {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    &__head {
      display: flex;
      align-items: center;
      gap: var(--origam-space---2);
      flex: 0 0 auto;
      padding: var(--origam-space---2) var(--origam-space---4);
      min-height: 2.75rem;
      border-block-end: 1px solid var(--origam-color__border---subtle);
    }

    &__head-icon {
      flex: 0 0 auto;
      color: var(--origam-color__action--primary---bg, #7c3aed);
    }

    &__head-title {
      flex: 1 1 auto;
      font-size: var(--origam-font__size---sm);
      font-weight: var(--origam-font__weight---bold);
      color: var(--origam-color__text---primary);
    }

    &__head-reset {
      flex: 0 0 auto;
    }

    &__tabs {
      display: flex;
      flex: 0 0 auto;
      gap: 0;
      padding-inline: var(--origam-space---4);
      border-block-end: 1px solid var(--origam-color__border---subtle);
    }

    &__tab {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0 var(--origam-space---2);
      padding: var(--origam-space---2) var(--origam-space---3);
      min-height: 2.25rem;
      margin-block-end: -1px;
      background: transparent;
      border: none;
      border-block-end: 2px solid transparent;
      cursor: pointer;
      font-size: var(--origam-font__size---sm);
      font-weight: var(--origam-font__weight---medium);
      color: var(--origam-color__text---secondary);
      transition: color 0.15s ease, border-color 0.15s ease;

      &:hover {
        color: var(--origam-color__text---primary);
      }

      &--active {
        color: var(--origam-color__text---primary);
        border-block-end-color: var(--origam-color__action--primary---bg, #7c3aed);
        font-weight: var(--origam-font__weight---bold);
      }
    }

    &__tab-count {
      font-size: 0.6875rem;
      font-weight: var(--origam-font__weight---regular);
      color: var(--origam-color__text---secondary);
      white-space: nowrap;
    }

    &__head--theme {
      justify-content: space-between;
    }

    &__scroll {
      flex: 1 1 auto;
      min-height: 14rem;
      overflow-y: visible;
    }

    &__form {
      display: block;
    }

    &__empty {
      margin: 0;
      padding: var(--origam-space---4);
      font-size: var(--origam-font__size---xs);
      color: var(--origam-color__text---secondary);
    }
  }

  .tb-group {
    border-block-end: 1px solid var(--origam-color__border---subtle);

    &__summary {
      display: flex;
      align-items: center;
      gap: var(--origam-space---2);
      padding: var(--origam-space---2) var(--origam-space---4);
      min-height: 2.25rem;
      cursor: pointer;
      list-style: none;
      transition: background-color 0.15s ease;

      &::-webkit-details-marker {
        display: none;
      }

      &:hover {
        background-color: var(--origam-color__surface---raised);
      }
    }

    &__label {
      flex: 1 1 auto;
      font-size: 0.625rem;
      font-weight: var(--origam-font__weight---semibold);
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--origam-color__text---secondary);
    }

    &__dot {
      flex: 0 0 auto;
      inline-size: 5px;
      block-size: 5px;
      border-radius: 50%;
      background-color: var(--origam-color__action--primary---bg, #7c3aed);
    }

    &__count {
      flex: 0 0 auto;
      min-inline-size: 1.125rem;
      padding: 1px 5px;
      font-size: 0.5625rem;
      font-weight: var(--origam-font__weight---bold);
      text-align: center;
      border-radius: var(--origam-radius---full);
      background-color: var(--origam-color__surface---raised);
      border: 1px solid var(--origam-color__border---subtle);
      color: var(--origam-color__text---secondary);
      font-variant-numeric: tabular-nums;
    }

    &__chevron {
      flex: 0 0 auto;
      color: var(--origam-color__text---secondary);
      transition: transform 0.15s ease;
    }

    &[open] &__chevron {
      transform: rotate(180deg);
    }

    &__body {
      padding: var(--origam-space---1) var(--origam-space---4) var(--origam-space---3);
    }
  }

  .tb-row {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--origam-space---2);
    padding-block: var(--origam-space---1);
    // Reserved left gutter for the per-row reset button (absolutely placed
    // inside it). Present on EVERY row so prop labels stay left-aligned
    // whether the row is edited (reset shown) or not.
    padding-inline-start: 1.5rem;
    min-height: 1.875rem;

    & + & {
      border-block-start: 1px solid var(--origam-color__border---subtle);
    }

    // When a rich control reveals its "Autre…" custom editor inline, the
    // control cell grows taller (select + reveal stacked). Top-align the row
    // so the prop label sits beside the select rather than floating in the
    // vertical centre of the whole (tall) cell.
    &:has(.tb-reveal) {
      align-items: flex-start;

      .tb-row__code {
        padding-block-start: 0.4375rem;
      }
    }

    &__code,
    &__var {
      flex: 1 1 auto;
      min-inline-size: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-family: var(--origam-font__family---mono);
      font-size: 0.625rem;
      color: var(--origam-color__text---secondary);
    }

    &__var {
      display: grid;
      gap: 1px;
      white-space: normal;
      font-family: inherit;
      overflow-wrap: anywhere;
    }

    &--theme &__control {
      flex-basis: 7.5rem;
      inline-size: 7.5rem;
    }

    &__path {
      font-family: var(--origam-font__family---mono);
      font-size: 0.6875rem;
      font-weight: var(--origam-font__weight---semibold);
      color: var(--origam-color__text---primary);
    }

    &__meaning {
      font-size: 0.6875rem;
      color: var(--origam-color__text---secondary);
    }

    &--edited &__code,
    &--edited &__var {
      color: var(--origam-color__action--primary---bg, #7c3aed);
    }

    &__control {
      flex: 0 0 9rem;
      inline-size: 9rem;
      min-inline-size: 0;
      display: flex;
      align-items: flex-start;
      gap: var(--origam-space---1);

      // Uniform control width: every control type (select trigger,
      // color-picker, input, rich control) fills this fixed cell so all rows
      // line up and none overflows the panel. Previously each kind had its
      // own inline-size (select 8.5rem / input 6rem / rich 9rem), so widths
      // were mismatched and the widest were clipped on the right.
      > * {
        inline-size: 100%;
        min-inline-size: 0;
      }

      // The Color / Rounded / Elevation / Border rich controls (#294)
      // dropped their popover — the "Autre…" custom editor reveals INLINE,
      // stacked BELOW the select but WITHIN this fixed 9rem cell (same width
      // as every other control, right-aligned column). The cell grows taller,
      // never wider; the reveal editors flow/wrap inside 9rem.
      :deep(.origam-field),
      :deep(.origam-input) {
        min-inline-size: 0;
      }

      // Control fields with a prepend swatch (color / bgColor) resolve
      // --origam-field---padding-start to ~0, so the field's start outline leg
      // collapses to ~1px and cannot round the left corner: the active field
      // renders square-left / round-right — a rectangle around the swatch.
      // Inset the content to the corner radius so the leg widens and both
      // corners round symmetrically.
      :deep(.origam-field--prepended) {
        --origam-field---padding-start: 14px;
      }
    }

    &__select,
    &__input,
    &__rich {
      inline-size: 100%;
      min-inline-size: 0;
    }

    &__reset {
      position: absolute;
      inset-inline-start: -0.375rem;
      inset-block-start: 0.125rem;
      flex: 0 0 auto;
      opacity: 0;
      transition: opacity 0.12s ease;
    }

    &:hover &__reset,
    &:focus-within &__reset {
      opacity: 1;
    }

    @media (hover: none) {
      &__reset {
        opacity: 1;
      }
    }

    &__color {
      display: flex;
      align-items: center;
      gap: var(--origam-space---1);
    }

    &__swatch {
      inline-size: 1.25rem;
      block-size: 1.25rem;
      padding: 0;
      border: 1px solid var(--origam-color__border---default);
      border-radius: var(--origam-radius---sm);
      background: none;
      cursor: pointer;
    }

    &__color-hex,
    &__token-text {
      inline-size: 4.5rem;
      padding: var(--origam-space---1) var(--origam-space---2);
      font-family: var(--origam-font__family---mono);
      font-size: 0.625rem;
      color: var(--origam-color__text---primary);
      background-color: var(--origam-color__surface---raised);
      border: 1px solid var(--origam-color__border---subtle);
      border-radius: var(--origam-radius---sm);

      &:focus {
        outline: none;
        border-color: var(--origam-color__action--primary---bg, #7c3aed);
      }
    }

    &__token-text {
      inline-size: 6rem;
    }
  }
</style>

<template>
  <article
    class="theming"
    data-cy="page-theming"
  >
    <enso-page-header
      category="tool"
      title-id="theming-title"
    >
      <template #breadcrumb>
        <origam-breadcrumb
          :items="breadcrumbItems"
          divider="/"
          :border="0"
          data-cy="theming-breadcrumb"
        />
      </template>

      <template #eyebrow>
        {{ t('nav.theming', 'Theming') }}
      </template>

      <template #title>
        {{ t('theming.title', 'Theme Builder') }}
      </template>

      <template #intro>
        {{ t('theming.lead', 'Pick a component, tune its props and CSS tokens, watch the preview update, then export a ready-to-register theme module.') }}
      </template>
    </enso-page-header>

    <origam-alert
      status="warning"
      border
      class="theming__dev-banner"
      data-cy="theming-dev-banner"
      :title="t('theming.dev_banner.title', 'Feature under development')"
      :text="t('theming.dev_banner.text', 'The Theme Builder is under active development — some features may be incomplete or change.')"
    />

    <section
      class="theming__topbar"
      :aria-label="t('theming.topbar.label', 'Theme builder toolbar')"
      data-cy="theming-topbar"
    >
      <origam-text-field
        v-model="state.name"
        :label="t('theming.name.label', 'Name')"
        variant="outlined"
        density="compact"
        hide-details
        class="theming__field theming__field--name"
        data-cy="theming-name"
      />
      <origam-text-field
        v-model="state.label"
        :label="t('theming.label.label', 'Label')"
        variant="outlined"
        density="compact"
        hide-details
        class="theming__field theming__field--label"
        data-cy="theming-label"
      />

      <span
        class="theming__divider"
        aria-hidden="true"
      />

      <origam-select
        v-model="state.preset"
        :label="t('theming.preset.label', 'Preset')"
        :items="presetItems"
        variant="outlined"
        density="compact"
        hide-details
        class="theming__field theming__field--preset"
        data-cy="theming-preset"
        @update:model-value="onSeedPreset"
      />

      <p
        class="theming__mods"
        aria-live="polite"
        data-cy="theming-mods"
      >
        <span
          class="theming__mods-dot"
          aria-hidden="true"
        />
        <strong data-cy="theming-mods-title">{{ outputTitle }}</strong>
        <span
          class="theming__mods-detail"
          data-cy="theming-output-summary"
        >{{ outputDetail }}</span>
      </p>

      <span
        class="theming__divider"
        aria-hidden="true"
      />

      <div class="theming__actions">
        <origam-btn
          variant="outlined"
          size="small"
          prepend-icon="mdi-restore"
          data-cy="theming-reset"
          @click="reset"
        >
          {{ t('theming.reset', 'Reset') }}
        </origam-btn>
        <origam-btn
          variant="outlined"
          size="small"
          prepend-icon="mdi-import"
          data-cy="theming-import-toggle"
          @click="importOpen = true"
        >
          {{ t('theming.seed.import_action', 'Import') }}
        </origam-btn>
        <origam-btn
          variant="text"
          size="small"
          prepend-icon="mdi-code-tags"
          data-cy="theming-view-code"
          @click="codeOpen = true"
        >
          {{ t('theming.output.view_code', 'View the code') }}
        </origam-btn>
        <origam-btn
          variant="outlined"
          size="small"
          :aria-label="t('theming.output.download_json_label', 'Download {file}', { file: jsonFileName }).replace('{file}', jsonFileName)"
          data-cy="theming-export-json"
          @click="downloadJson"
        >
          {{ t('theming.output.download_json', 'JSON') }}
        </origam-btn>
        <origam-btn
          bg-color="primary"
          variant="flat"
          size="small"
          prepend-icon="mdi-download"
          data-cy="theming-export-ts"
          @click="download"
        >
          {{ t('theming.output.download_ts', 'Download {file}', { file: fileName }).replace('{file}', fileName) }}
        </origam-btn>
      </div>
    </section>

    <origam-dialog
      v-model="importOpen"
      :title="t('theming.seed.import_dialog_title', 'Import a theme')"
      size="small"
      data-cy="theming-import-dialog"
    >
      <template #content>
        <div class="theming__import-dialog">
          <origam-textarea-field
            v-model="importText"
            :label="t('theming.seed.import_label', 'Paste a theme module or JSON')"
            :placeholder="t('theming.seed.import_placeholder', 'Paste a theme module or a JSON object…')"
            variant="outlined"
            density="compact"
            hide-details
            :rows="6"
            class="theming__import-text"
            data-cy="theming-import-text"
          />
          <origam-alert
            v-if="importError"
            status="error"
            density="compact"
            data-cy="theming-import-error"
          >
            {{ t('theming.seed.import_error', 'Could not parse that theme — paste a valid IOrigamTheme module or JSON object.') }}
          </origam-alert>
        </div>
      </template>
      <template #footer>
        <origam-btn
          color="primary"
          variant="tonal"
          prepend-icon="mdi-import"
          data-cy="theming-import-btn"
          @click="onImport"
        >
          {{ t('theming.seed.import_action', 'Import') }}
        </origam-btn>
      </template>
    </origam-dialog>

    <origam-dialog
      v-model="codeOpen"
      :title="fileName"
      size="large"
      data-cy="theming-code-dialog"
    >
      <template #content>
        <div class="theming__code">
          <origam-btn-toggle
            v-model="codeMode"
            mandatory
            divided
            variant="outlined"
            color="primary"
            size="small"
            :aria-label="t('theming.output.code_mode', 'Mode shown')"
            data-cy="theming-code-mode"
          >
            <origam-btn
              value="light"
              data-cy="theming-code-mode-light"
            >
              {{ t('theming.mode.light', 'Light') }}
            </origam-btn>
            <origam-btn
              value="dark"
              data-cy="theming-code-mode-dark"
            >
              {{ t('theming.mode.dark', 'Dark') }}
            </origam-btn>
          </origam-btn-toggle>

          <origam-code
            :code="shownCode"
            lang="ts"
            :filename="fileName"
            copyable
            data-cy="theming-generated-code"
          />
        </div>
      </template>
      <template #footer>
        <origam-btn
          bg-color="primary"
          variant="flat"
          prepend-icon="mdi-download"
          data-cy="theming-code-download"
          @click="download"
        >
          {{ t('theming.output.download_ts', 'Download {file}', { file: fileName }).replace('{file}', fileName) }}
        </origam-btn>
      </template>
    </origam-dialog>

    <div class="theming__body">
      <div class="theming__col theming__col--nav">
        <origam-btn-toggle
          v-model="scope"
          mandatory
          divided
          variant="outlined"
          color="primary"
          size="small"
          class="theming__scope"
          :aria-label="t('theming.scope.label', 'What to edit')"
          data-cy="theming-scope"
        >
          <origam-btn
            value="component"
            data-cy="theming-scope-component"
          >
            {{ t('theming.scope.component', 'Component') }}
          </origam-btn>
          <origam-btn
            value="theme"
            data-cy="theming-scope-theme"
          >
            {{ t('theming.scope.theme', 'Theme') }}
          </origam-btn>
        </origam-btn-toggle>

        <theme-builder-theme-nav
          v-if="isThemeScope"
          :sections="themeVarSections"
          :active-group="activeGroup"
          @select="activeThemeGroup = $event"
        />
        <theme-builder-nav
          v-else
          :categories="nav"
          :active-slug="activeSlug"
          @select="onSelectComponent"
        />
      </div>

      <div
        v-if="activeEntry"
        class="theming__col theming__col--center"
      >
        <theme-builder-preview
          :entry="activeEntry"
          :active-mode="state.activeMode"
          :split="split"
          :scope="scope"
          :preview-props="activePreviewProps"
          :theme-defaults="state.defaults"
          :light-style="lightStyle"
          :dark-style="darkStyle"
          @update:active-mode="state.activeMode = $event"
          @update:split="split = $event"
        />
      </div>

      <theme-builder-controls
        v-if="activeEntry"
        :entry="activeEntry"
        :active-mode="state.activeMode"
        :prop-value="propValue"
        :token-value="tokenValue"
        :is-prop-edited="isPropEdited"
        :is-token-edited="isTokenEdited"
        :component-edit-count="componentEditCount"
        :group-edit-count="groupEditCount"
        :token-group-edit-count="tokenGroupEditCount"
        :theme-var-sections="themeVarSections"
        :scope="scope"
        :active-theme-group="activeGroup"
        class="theming__col theming__col--panel"
        @update:active-mode="state.activeMode = $event"
        @set-prop="onSetProp"
        @set-token="onSetToken"
        @reset-component="onResetComponent"
      />
    </div>
  </article>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref, watch } from 'vue'

  import { useLocaleHref } from '~/composables/useLocaleHref'
  import { useT } from '~/composables/useT'
  import { useThemeBuilder } from '~/composables/useThemeBuilder'
  import type { TEditMode } from '~/interfaces/theme-builder.interface'
  import type { TThemeBuilderScope } from '~/types/theme-builder-controls.type'

  import ThemeBuilderNav from '~/components/ThemeBuilderNav.vue'
  import ThemeBuilderThemeNav from '~/components/ThemeBuilderThemeNav.vue'
  import ThemeBuilderPreview from '~/components/ThemeBuilderPreview.vue'
  import ThemeBuilderControls from '~/components/ThemeBuilderControls.vue'

  const { t, tn } = useT()

  // Pas de `ctaSurface` : depuis que le code généré vit dans une modale (#1686), la page finit sur le fond du site.
  const route = useRoute()
  const { localeHref } = useLocaleHref()
  const { resolvedMode } = useTheme()

  const breadcrumbItems = computed(() => [
    { title: t('nav.home', 'Home'), to: localeHref('/') },
    { title: t('nav.theming', 'Theming') },
    { title: t('theming.title', 'Theme Builder') }
  ])

  const {
    entries,
    nav,
    state,
    themeVarSections,
    codeFor,
    editBreakdown,
    fileName,
    jsonFileName,
    presets,
    propValue,
    setProp,
    tokenValue,
    setToken,
    previewProps,
    previewStyle,
    isPropEdited,
    isTokenEdited,
    componentEditCount,
    groupEditCount,
    tokenGroupEditCount,
    resetComponent,
    reset,
    download,
    downloadJson,
    importTheme,
    seedPreset,
    seedFromQuery,
    clearPreset,
    loadStorage,
    startAutoPersist
  } = useThemeBuilder()

  onMounted(() => {
    loadStorage()
    seedFromQuery(route.query.preset, route.query.mode)
    // #1686 (décision propriétaire, 2026-12-02) : l'aperçu s'ouvre sur le mode du site ; `?mode=dark` reste prioritaire.
    if (route.query.mode !== 'dark') state.activeMode = resolvedMode.value
    startAutoPersist()
  })

  useSeoMeta({
    title: () => t('theming.meta.title', 'Theme builder · origam design system'),
    description: () =>
      t(
        'theming.meta.description',
        'Configure a default origam theme visually — edit component props and CSS tokens with a live preview, then export a ready-to-use theme module.'
      )
  })

  const defaultSlug = computed(() => {
    const preferred = entries.value.find(e => e.slug === 'btn')
    if (preferred) return preferred.slug
    return entries.value[0]?.slug ?? ''
  })

  /*
   * ⛔ `activeSlug` must NOT snapshot `defaultSlug.value` into a `ref` here
   * (#741). `entries` is derived from a `useAsyncData` that has not resolved yet
   * when this setup body runs on the SERVER: the snapshot captured `''`, the
   * lookup below fell through to `entries.value[0]` and the server rendered
   * the FIRST component of the catalogue (Alert) in the preview and the
   * controls column. On the client the same `useAsyncData` reads the payload
   * synchronously during setup, so the snapshot captured `'btn'` — a whole
   * different component. Measured on /theming: 1 console error
   * (« Hydration completed but contains mismatches. ») and 40 mismatch
   * warnings, among them `- rendered on server: Alert / - expected on
   * client: Btn` and the `tb-nav__item--active` class on the nav item.
   *
   * `selectedSlug` therefore holds only an EXPLICIT user choice, and the
   * effective slug is a `computed` that falls back to `defaultSlug` — read at
   * render time, so both sides agree.
   */
  const selectedSlug = ref<string>('')

  const activeSlug = computed<string>(() => selectedSlug.value || defaultSlug.value)

  const activeEntry = computed(() => entries.value.find(e => e.slug === activeSlug.value) ?? entries.value[0])

  const split = ref<boolean>(false)

  const importOpen = ref<boolean>(false)
  const importText = ref<string>('')
  const importError = ref<boolean>(false)

  watch(importOpen, (open) => {
    if (open) {
      importText.value = ''
      importError.value = false
    }
  })

  const presetItems = computed(() => [
    { title: t('theming.preset.none', '— none —'), value: '' },
    ...presets.map(p => ({ title: t(p.labelKey, p.labelFallback), value: p.key }))
  ])

  const onSelectComponent = (slug: string): void => {
    selectedSlug.value = slug
  }

  const onSetProp = (slug: string, prop: string, value: unknown): void => setProp(slug, prop, value)
  const onSetToken = (mode: TEditMode, cssVar: string, value: string): void => setToken(mode, cssVar, value)
  const onResetComponent = (slug: string): void => resetComponent(slug)

  const onSeedPreset = (key: unknown): void => {
    if (typeof key !== 'string') return
    if (!key) {
      clearPreset()
      return
    }
    seedPreset(key)
  }

  const onImport = (): void => {
    const ok = importTheme(importText.value)
    importError.value = !ok
    if (ok) {
      importText.value = ''
      importOpen.value = false
    }
  }

  const lightStyle = computed(() =>
    activeEntry.value ? previewStyle(activeEntry.value.slug, 'light') : {}
  )
  const darkStyle = computed(() =>
    activeEntry.value ? previewStyle(activeEntry.value.slug, 'dark') : {}
  )
  const activePreviewProps = computed(() =>
    activeEntry.value ? previewProps(activeEntry.value.slug) : {}
  )

  /*********************************************************
   * Portée Composant / Thème (§6.2)
   *
   * @description
   * « Composant » règle un composant (liste + props + jetons) ; « Thème » règle
   * un groupe de variables globales, et l'aperçu montre une scène de plusieurs
   * composants pour que l'effet d'une variable globale se voie d'un coup.
   ********************************************************/
  const scope = ref<TThemeBuilderScope>('component')
  const isThemeScope = computed(() => scope.value === 'theme')
  const activeThemeGroup = ref<string>('')
  const activeGroup = computed(() => activeThemeGroup.value || themeVarSections[0]?.id || '')

  /*********************************************************
   * Résumé et code du thème (§6.1)
   *
   * @description
   * Le résumé étiqueté vit dans la barre, là où l'on règle ; le module complet
   * s'ouvre à la demande, dans une modale, pour un mode à la fois.
   ********************************************************/
  const codeOpen = ref(false)
  const codeMode = ref<TEditMode>('light')
  const shownCode = computed(() => codeFor([codeMode.value]))

  const outputTitle = computed(() => {
    const { total } = editBreakdown.value

    return total === 0
      ? t('theming.output.empty', 'No changes yet')
      : tn('theming.output.modifications', total, { one: '{count} change', other: '{count} changes' })
  })

  const outputDetail = computed(() => {
    const { props, vars, tokens, total } = editBreakdown.value

    if (total === 0) return t('theming.output.empty_hint', 'Edit a prop or a theme variable to build your theme.')

    return [
      props ? tn('theming.output.detail_props', props, { one: '{count} prop', other: '{count} props' }) : '',
      vars ? tn('theming.output.detail_vars', vars, { one: '{count} theme variable', other: '{count} theme variables' }) : '',
      tokens ? tn('theming.output.detail_tokens', tokens, { one: '{count} component token', other: '{count} component tokens' }) : '',
      t('theming.output.detail_modes', 'light and dark')
    ].filter(Boolean).join(' · ')
  })
</script>

<style scoped lang="scss">
  .theming {
    display: flex;
    flex-direction: column;
    min-height: calc(100vh - var(--marketing-header-height));

    &__dev-banner {
      flex: none;
      margin: var(--origam-space---4);
      margin-block-end: 0;
    }

    &__topbar {
      display: flex;
      align-items: center;
      gap: var(--origam-space---4);
      flex: 0 0 auto;
      margin-block-start: var(--origam-space---4);
      padding: var(--origam-space---4) var(--origam-space---5);
      min-height: 4rem;
      background-color: var(--origam-color__surface---default);
      border-block-end: 1px solid var(--origam-color__border---default);
      flex-wrap: wrap;
      --origam-field---font-size: 0.75rem;
      --origam-field---padding-top: 0px;
      --origam-field---padding-bottom: 0px;
      --origam-field---padding-start: 8px;
      --origam-field---padding-end: 8px;
      --origam-field---border-radius: var(--origam-radius---sm);
      --origam-input---font-size: 0.75rem;
      --origam-input__control---height-sm: 28px;
      --origam-select---min-width: 0;

      :deep(.origam-field) {
        font-size: 0.75rem;
      }

      :deep(.origam-field__input) {
        min-height: 28px;
        padding-top: 5px;
        padding-bottom: 5px;
      }

      :deep(.origam-select__selection-text),
      :deep(.origam-input__control) {
        font-size: 0.75rem;
      }
    }

    &__divider {
      flex: 0 0 auto;
      inline-size: 1px;
      block-size: 1.375rem;
      background-color: var(--origam-color__border---default);

      @media (max-width: 48rem) {
        display: none;
      }
    }

    &__field {
      flex: 0 0 auto;

      &--name {
        inline-size: 8.5rem;
      }

      &--label {
        inline-size: 8.5rem;
      }

      &--preset {
        inline-size: 10rem;
      }
    }

    &__mods {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: var(--origam-space---1) var(--origam-space---2);
      flex: 1 1 14rem;
      margin: 0;
      font-size: var(--origam-font__size---xs);
      color: var(--origam-color__text---secondary);

      strong {
        color: var(--origam-color__text---primary);
        font-variant-numeric: tabular-nums;
      }
    }

    &__mods-dot {
      inline-size: 6px;
      block-size: 6px;
      border-radius: 50%;
      background-color: var(--origam-color__action--primary---bg);
    }

    &__mods-detail {
      color: var(--origam-color__text---secondary);
      white-space: normal;
    }

    &__scope {
      display: flex;
      margin: var(--origam-space---2);
    }

    &__code {
      display: grid;
      justify-items: start;
      gap: var(--origam-space---3);
      padding: var(--origam-space---4);

      > :last-child {
        justify-self: stretch;
      }
    }

    &__actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: var(--origam-space---1);
      flex: 0 0 auto;
      max-inline-size: 100%;
    }

    &__import-dialog {
      display: flex;
      flex-direction: column;
      gap: var(--origam-space---3);
      padding: var(--origam-space---4);
    }

    &__import-text {
      width: 100%;
    }

    &__body {
      // Au-dessus du lavis de la bande « Generated theme » (EnsoSection, z-index 1).
      position: relative;
      z-index: 2;
      display: grid;
      grid-template-columns: 14rem 1fr 20rem;
      grid-auto-rows: min-content;
      align-items: start;
      flex: 1 1 auto;
      min-height: 0;
      height: auto;

      @media (max-width: 64rem) {
        grid-template-columns: 12rem 1fr 17rem;
      }

      @media (max-width: 48rem) {
        grid-template-columns: 1fr;
        overflow-y: auto;
      }
    }

    &__col {
      min-height: auto;
    }

    &__col--center {
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
      overflow: visible;
      padding: var(--origam-space---4);
      background-color: var(--origam-color__surface---sunken);
      border-inline: 1px solid var(--origam-color__border---default);
      position: sticky;
      top: var(--marketing-header-height);
      max-height: calc(100vh - var(--marketing-header-height));
      overflow-y: auto;

      @media (max-width: 48rem) {
        border-inline: none;
        border-block: 1px solid var(--origam-color__border---default);
        position: static;
        max-height: none;
        overflow-y: visible;
      }
    }
  }
</style>

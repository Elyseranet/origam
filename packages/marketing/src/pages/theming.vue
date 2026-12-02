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
      rounded="lg"
      :elevation="2"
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

      <div class="theming__spacer"/>

      <p
        class="theming__mods"
        aria-live="polite"
        data-cy="theming-mods"
      >
                <span
                  class="theming__mods-dot"
                  aria-hidden="true"
                />
        <strong>{{ editCount }}</strong>
        {{ t('theming.mods', 'modifications') }}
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
          variant="outlined"
          size="small"
          prepend-icon="mdi-code-json"
          data-cy="theming-export-json"
          @click="downloadJson"
        >
          {{ t('theming.export_json', 'Export JSON') }}
        </origam-btn>
        <origam-btn
          color="primary"
          variant="outlined"
          size="small"
          prepend-icon="mdi-download"
          data-cy="theming-export-ts"
          @click="download"
        >
          {{ t('theming.export_ts', 'Export .ts') }}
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
            type="danger"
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

    <div class="theming__body">
      <theme-builder-nav
        :categories="nav"
        :active-slug="activeSlug"
        class="theming__col theming__col--nav"
        @select="onSelectComponent"
      />

      <div
        v-if="activeEntry"
        class="theming__col theming__col--center"
      >
        <theme-builder-preview
          :entry="activeEntry"
          :active-mode="state.activeMode"
          :split="split"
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
        class="theming__col theming__col--panel"
        @set-prop="onSetProp"
        @set-token="onSetToken"
        @reset-component="onResetComponent"
      />
    </div>

    <enso-section
      surface="overlay"
      after="default"
      class="theming__output"
      aria-labelledby="theming-output-title"
      data-cy="theming-output"
    >
      <header class="theming__output-head">
        <origam-title
          id="theming-output-title"
          tag="h2"
          class="theming__output-title"
        >
          {{ t('theming.output.title', 'Generated theme') }}
        </origam-title>
        <p
          class="theming__output-summary"
          aria-live="polite"
          data-cy="theming-output-summary"
        >
          {{ outputSummary }}
        </p>
      </header>

      <div class="theming__output-actions">
        <origam-btn
          color="primary"
          variant="flat"
          prepend-icon="mdi-download"
          data-cy="theming-output-download-ts"
          @click="download"
        >
          {{ t('theming.output.download_ts', 'Download {file}', { file: fileName }).replace('{file}', fileName) }}
        </origam-btn>
        <origam-btn
          variant="outlined"
          prepend-icon="mdi-code-json"
          data-cy="theming-output-download-json"
          @click="downloadJson"
        >
          {{ t('theming.output.download_json', 'Download JSON') }}
        </origam-btn>
        <origam-btn
          variant="text"
          prepend-icon="mdi-code-tags"
          data-cy="theming-view-code"
          @click="codeOpen = true"
        >
          {{ t('theming.output.view_code', 'View the code') }}
        </origam-btn>
      </div>

      <origam-dialog
        v-model="codeOpen"
        :title="t('theming.output.title', 'Generated theme')"
        size="large"
        data-cy="theming-code-dialog"
      >
        <template #content>
          <origam-code
            :code="generatedCode"
            lang="ts"
            :filename="fileName"
            copyable
            data-cy="theming-generated-code"
          />
        </template>
      </origam-dialog>
    </enso-section>
  </article>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref, watch } from 'vue'

  import { useLocaleHref } from '~/composables/useLocaleHref'
  import { useT } from '~/composables/useT'
  import { useThemeBuilder } from '~/composables/useThemeBuilder'
  import type { TEditMode } from '~/interfaces/theme-builder.interface'

  import ThemeBuilderNav from '~/components/ThemeBuilderNav.vue'
  import ThemeBuilderPreview from '~/components/ThemeBuilderPreview.vue'
  import ThemeBuilderControls from '~/components/ThemeBuilderControls.vue'

  const { t, tn } = useT()

  definePageMeta({ ctaSurface: 'overlay' })
  const route = useRoute()
  const { localeHref } = useLocaleHref()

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
    editCount,
    generatedCode,
    fileName,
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
   * Thème généré (§6.1)
   *
   * @description
   * Plus de mur de code en pleine page : un résumé de ce qui change, les deux
   * téléchargements, et le module complet seulement sur demande (modale).
   ********************************************************/
  const codeOpen = ref(false)

  const outputSummary = computed(() => {
    const propCount = Object.values(state.defaults).reduce((n, props) => n + Object.keys(props).length, 0)
    const tokenCount = Object.keys(state.cssVars.light).length + Object.keys(state.cssVars.dark).length

    if (propCount + tokenCount === 0) return t('theming.output.empty', 'Nothing changed yet — edit a prop or a theme variable to build your theme.')

    return [
      tn('theming.output.summary_props', propCount, { one: '{count} prop changed', other: '{count} props changed' }),
      tn('theming.output.summary_tokens', tokenCount, { one: '{count} variable changed', other: '{count} variables changed' }),
      t('theming.output.summary_modes', 'light + dark')
    ].join(' · ')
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

    &__spacer {
      flex: 1 1 auto;
    }

    &__mods {
      display: flex;
      align-items: center;
      gap: var(--origam-space---1);
      flex: 0 0 auto;
      margin: 0;
      font-size: var(--origam-font__size---xs);
      color: var(--origam-color__text---secondary);
      white-space: nowrap;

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

    &__actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: var(--origam-space---1);
      flex: 0 1 auto;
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

    &__output {
      flex: 0 0 auto;
      display: flex;
      flex-direction: column;
      gap: var(--origam-space---2);
      padding-inline: var(--origam-space---4);
      overflow: visible;
    }

    &__output-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: var(--origam-space---1) var(--origam-space---3);
      flex: 0 0 auto;
    }

    &__output-title {
      margin: 0;
      font-size: var(--origam-font__size---sm);
    }

    &__output-summary {
      margin: 0;
      font-size: var(--origam-font__size---sm);
      color: var(--origam-color__text---secondary);
    }

    &__output-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--origam-space---2);
      padding-block: var(--origam-space---2) var(--origam-space---4);
    }
  }
</style>

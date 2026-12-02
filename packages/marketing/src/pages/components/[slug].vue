<template>
  <article
    class="component-detail home"
    :data-cy="`page-component-${slug}`"
  >
    <div
      v-if="!catalogEntry"
      class="component-detail-not-found"
      data-cy="component-not-found"
    >
      <origam-container class="component-detail-not-found__inner">
        <origam-avatar
          icon="mdi-help-circle-outline"
          color="warning"
          size="64"
          aria-hidden="true"
        />

        <origam-title
          tag="h1"
          class="component-detail-not-found__title"
        >
          {{ t('components.detail.not_found.title', 'Component not found') }}
        </origam-title>

        <p class="component-detail-not-found__desc">
          {{ t('components.detail.not_found.desc', 'No component matches the slug') }}
          <origam-code
            :code="slug"
            lang="plaintext"
            compact
            class="component-detail-not-found__slug-code"
          />
        </p>

        <origam-btn
          :to="localeHref('/components')"
          prepend-icon="mdi-arrow-left"
          variant="tonal"
          color="primary"
          data-cy="component-not-found-back"
        >
          {{ t('components.detail.not_found.back', 'Back to catalogue') }}
        </origam-btn>
      </origam-container>
    </div>

    <template v-else>
      <enso-page-header
        category="catalog"
        title-id="component-title"
      >
        <template #breadcrumb>
          <catalog-breadcrumb
            kind="component"
            :name="componentName"
            :parent="parentEntry"
          />
        </template>

        <template #eyebrow>
          {{ t('nav.components', 'Components') }}
        </template>

        <template #title>
          {{ componentName }}
        </template>

        <template
          v-if="componentDescKey || componentDescFallback"
          #intro
        >
          {{ t(componentDescKey, componentDescFallback) }}
        </template>

        <template #default>
          <div class="component-hero__chips">
            <origam-chip
              color="primary"
              size="small"
              class="component-hero__category-chip"
            >
              {{ componentCategory }}
            </origam-chip>

            <origam-chip
              v-if="displayDoc?.packageNote !== 'beta' && displayDoc?.packageNote !== 'experimental'"
              size="small"
              color="success"
              prepend-icon="mdi-circle"
              class="component-hero__status-chip"
            >
              {{ t('components.detail.hero.stable_label', 'stable') }}
            </origam-chip>
          </div>

          <div class="component-hero__bottom">
            <nav
              class="component-hero__actions"
              :aria-label="t('components.detail.external_links_label', 'External resources')"
            >

              <origam-btn
                :href="sourceUrl"
                target="_blank"
                rel="noopener noreferrer"
                variant="text"
                size="small"
                prepend-icon="mdi-github"
                data-cy="component-source-link"
              >
                {{ t('components.detail.hero.source_label', 'Source') }}
              </origam-btn>
            </nav>

            <origam-btn
              class="component-hero__import"
              variant="text"
              size="small"
              :aria-label="`${importStatement} — ${t('components.detail.hero.import_label', 'Copy import statement')}`"
              :data-cy="`component-import-btn-${slug}`"
              @click="copyImport"
            >
              <span class="component-hero__import-text">{{ importStatement }}</span>
              <origam-icon
                :icon="importCopied ? 'mdi-check' : 'mdi-content-copy'"
                size="14"
                aria-hidden="true"
              />
            </origam-btn>
          </div>
        </template>
      </enso-page-header>

      <catalog-fiche
        :sections="tocSections"
        category="component"
      >
        <catalog-band
          v-if="hasPreview"
          id="section-preview"
          :eyebrow="bands['section-preview'].eyebrow"
          :title="bands['section-preview'].title"
          :lead="bands['section-preview'].lead"
          data-cy="component-preview"
        >
          <div
            class="component-hero__preview-stage"
            :aria-label="`${t('components.detail.hero.preview_label', 'Preview')} — ${componentName}`"
            data-cy="component-preview-stage"
          >
            <div
              v-for="variant in heroVariants"
              :key="variant.label"
              class="component-hero__preview-variant"
              :data-cy="`preview-variant-${variantSlugOf(variant.label)}`"
            >
              <client-only>
                <template v-if="hostEntry">
                  <playground-scene-node
                    v-for="root in variant.roots"
                    :key="root.id"
                    :instance="root"
                    :registry="hostEntry.registry"
                  />
                </template>
                <template #fallback>
                  <p class="component-preview__loading">
                    {{ previewLoadingText }}
                  </p>
                </template>
              </client-only>
              <span class="component-hero__preview-variant-label">{{ variant.label }}</span>
            </div>
          </div>
        </catalog-band>

        <catalog-band
          v-if="hasAnatomy"
          id="section-anatomy"
          class="component-anatomy"
          :eyebrow="bands['section-anatomy'].eyebrow"
          :title="t('components.detail.anatomy.title', 'Anatomy')"
          :lead="t('components.detail.anatomy.desc', 'Visual breakdown of the component internal structure with BEM class call-outs.')"
          data-cy="component-anatomy"
        >

          <template v-if="displayDoc?.anatomy?.svg">
            <figure class="component-anatomy__figure">
              <div class="component-anatomy__svg-wrap">
                <svg
                  :viewBox="displayDoc?.anatomy?.svgViewBox ?? '0 0 700 260'"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  :aria-labelledby="`anat-title-${slug} anat-desc-${slug}`"
                  class="component-anatomy__svg"
                >
                  <title :id="`anat-title-${slug}`">{{ displayDoc?.anatomy?.svgTitle ?? `Anatomy of
                    Origam${componentName}` }}</title>
                  <desc :id="`anat-desc-${slug}`">{{ displayDoc?.anatomy?.svgDesc ?? '' }}</desc>
                  <g v-html="displayDoc?.anatomy?.svg"/>
                </svg>
              </div>
              <figcaption
                v-if="displayDoc?.anatomy?.figcaption"
                class="component-anatomy__figcaption"
                v-html="sanitizeAnatomyHtml(displayDoc?.anatomy?.figcaption ?? '')"
              />
            </figure>

            <dl
              v-if="displayDoc?.anatomy?.legend?.length"
              class="component-anatomy__legend"
              :aria-label="t('components.detail.anatomy.title', 'Anatomy legend')"
              data-cy="component-anatomy-table"
            >
              <div
                v-for="item in displayDoc?.anatomy?.legend"
                :key="item.num"
                class="component-anatomy__legend-item"
                :class="{ 'component-anatomy__legend-item--active': activeZoneNums.includes(item.num) }"
              >
                <dt class="component-anatomy__legend-dt">
                  <i
                    class="component-anatomy__marker"
                    :aria-label="String(item.num)"
                  >{{ item.num }}</i>
                  <span class="component-anatomy__legend-class">{{ item.cls }}</span>
                </dt>
                <dd
                  class="component-anatomy__legend-desc"
                  v-html="sanitizeAnatomyHtml(t(item.descriptionKey, item.descriptionFallback))"
                />
              </div>
            </dl>
          </template>
        </catalog-band>

        <catalog-band
          v-if="hasApi"
          id="section-api"
          :eyebrow="bands['section-api'].eyebrow"
          :title="bands['section-api'].title"
          :lead="bands['section-api'].lead"
          data-cy="component-api"
        >
          <section
            v-if="hasProps"
            id="section-props"
            class="component-subsection component-props"
            aria-labelledby="component-props-title"
            data-cy="component-props"
          >
            <header class="component-subsection__header">
              <origam-title
                id="component-props-title"
                tag="h3"
                class="component-subsection__title"
              >
                {{ t('components.detail.props.title', 'Props') }}
              </origam-title>
              <p class="component-subsection__desc">
                {{ t('components.detail.props.desc', 'All props accepted by this component, with their type, default value and description.') }}
              </p>
            </header>

            <row-list
              :items="displayDoc?.props ?? []"
              row-prefix="prop-row"
              :copy-value="propCopyAttr"
              data-cy="component-props-table"
            />
          </section>

          <section
            v-if="hasSlots"
            id="section-slots"
            class="component-subsection component-slots"
            aria-labelledby="component-slots-title"
            data-cy="component-slots"
          >
            <header class="component-subsection__header">
              <origam-title
                id="component-slots-title"
                tag="h3"
                class="component-subsection__title"
              >
                {{ t('components.detail.slots.title', 'Slots') }}
              </origam-title>
              <p class="component-subsection__desc">
                {{ t('components.detail.slots.desc', 'Content slots exposed by this component.') }}
              </p>
            </header>

            <div
              class="component-slots__layout"
              :class="{ 'component-slots__layout--with-schema': hasSlotZones }"
            >
              <figure
                v-if="hasSlotZones"
                ref="slotSchemaRef"
                class="component-slots__schema"
                :class="{ 'component-slots__schema--active': activeZoneNums.length > 0 }"
                aria-hidden="true"
                data-cy="component-slots-schema"
                @click="handleSchemaClick"
              >
                <svg
                  :viewBox="displayDoc?.anatomy?.svgViewBox ?? '0 0 700 260'"
                  xmlns="http://www.w3.org/2000/svg"
                  class="component-slots__svg"
                >
                  <g v-html="displayDoc?.anatomy?.svg" />
                </svg>
                <figcaption class="component-slots__schema-caption">
                  {{ t('components.detail.slots.schema_hint', 'Hover or focus a slot to see where its content goes.') }}
                </figcaption>
              </figure>

              <row-list
                :items="displayDoc?.slots ?? []"
                row-prefix="slot-row"
                data-cy="component-slots-table"
                @mouseover="handleSlotHover"
                @mouseleave="activeSlot = null"
              >
                <template #item="{ item }">
                  <dt
                    class="prop-list__dt"
                    :class="{ 'component-slots__name--active': activeSlot === item.label }"
                    :data-slot="item.label"
                  >
                    <span class="prop-list__name-mono">#{{ item.label }}</span>

                    <origam-code
                      v-if="item.value && item.value !== '—'"
                      :code="item.value"
                      lang="typescript"
                      compact
                      copyable
                      class="prop-list__slot-props-code"
                    />
                    <origam-btn
                      v-if="slotZones[item.label]"
                      size="x-small"
                      variant="tonal"
                      class="component-slots__zone"
                      :aria-pressed="activeSlot === item.label"
                      :aria-label="slotZoneAriaLabel(item.label)"
                      :data-cy="`slot-zone-${item.label}`"
                      @focus="activeSlot = item.label"
                      @blur="activeSlot = null"
                      @click="activeSlot = item.label"
                    >
                      {{ slotZoneLabel(item.label) }}
                    </origam-btn>
                    <span
                      v-else-if="hasSlotZones"
                      class="component-slots__no-zone"
                      :data-cy="`slot-no-zone-${item.label}`"
                    >{{ t('components.detail.slots.no_zone', 'No zone on the diagram') }}</span>
                  </dt>
                  <dd class="prop-list__dd">
                    <template v-if="rowDescription(item)">{{ rowDescription(item) }}</template>
                    <span
                      v-else
                      class="prop-list__undocumented"
                    >{{ t('reference.row_list.undocumented', 'Not documented yet') }}</span>
                  </dd>
                </template>
              </row-list>
            </div>
          </section>

          <section
            v-if="hasEmits"
            id="section-emits"
            class="component-subsection component-emits"
            aria-labelledby="component-emits-title"
            data-cy="component-emits"
          >
            <header class="component-subsection__header">
              <origam-title
                id="component-emits-title"
                tag="h3"
                class="component-subsection__title"
              >
                {{ t('components.detail.emits.title', 'Emits') }}
              </origam-title>
              <p class="component-subsection__desc">
                {{ t('components.detail.emits.desc', 'Events emitted by this component.') }}
              </p>
            </header>

            <row-list
              :items="displayDoc?.emits ?? []"
              row-prefix="emit-row"
              data-cy="component-emits-table"
            >
              <template #item="{ item }">
                <dt class="prop-list__dt">
                  <span class="prop-list__name-mono">@{{ item.label }}</span>

                  <nuxt-link
                    v-if="isTypeRefOf(item.type) && referenceTypePath(item.type.kind, item.type.slug)"
                    :to="localeHref(referenceTypePath(item.type.kind, item.type.slug))"
                    class="prop-list__type-link"
                  >
                    <origam-chip
                      size="x-small"
                      color="primary"
                      class="prop-list__type-chip"
                    >
                      {{ isTypeRefOf(item.type) ? item.type.label : item.type }}
                    </origam-chip>
                  </nuxt-link>
                  <origam-chip
                    v-else
                    size="x-small"
                    class="prop-list__type-chip prop-list__type-chip--primitive"
                  >
                    {{ isTypeRefOf(item.type) ? item.type.label : item.type }}
                  </origam-chip>
                </dt>
                <dd class="prop-list__dd">
                  <template v-if="rowDescription(item)">{{ rowDescription(item) }}</template>
                    <span
                      v-else
                      class="prop-list__undocumented"
                    >{{ t('reference.row_list.undocumented', 'Not documented yet') }}</span>
                </dd>
              </template>
            </row-list>
          </section>

          <section
            v-if="hasExposed"
            id="section-exposed"
            class="component-subsection component-exposed"
            aria-labelledby="component-exposed-title"
            data-cy="component-exposed"
          >
            <header class="component-subsection__header">
              <origam-title
                id="component-exposed-title"
                tag="h3"
                class="component-subsection__title"
              >
                {{ t('components.detail.exposed.title', 'Exposed members') }}
              </origam-title>
              <p class="component-subsection__desc">
                {{ t('components.detail.exposed.desc', 'Properties and methods accessible via template ref (defineExpose). Use them for programmatic control.') }}
              </p>
            </header>

            <row-list
              :items="displayDoc?.exposed ?? []"
              row-prefix="exposed-row"
              data-cy="component-exposed-table"
            >
              <template #name="{ label, item }">
                {{ label }}{{ isCallableType(item.type) ? '()' : '' }}
              </template>
            </row-list>
          </section>

          <section
            v-if="hasComposable"
            id="section-composable"
            class="component-subsection component-composable"
            aria-labelledby="component-composable-title"
            data-cy="component-composable"
          >
            <header class="component-subsection__header">
              <origam-title
                id="component-composable-title"
                tag="h3"
                class="component-subsection__title"
              >
                {{ t('components.detail.composable.title', 'Composable') }}
              </origam-title>
              <p class="component-subsection__desc">
                {{ t(displayDoc?.composable?.descriptionKey ?? '', displayDoc?.composable?.descriptionFallback ?? '') }}
              </p>
            </header>

            <div class="component-composable__body">
              <origam-title
                tag="h3"
                class="component-composable__sub-title"
              >
                {{ t('components.detail.composable.signature_label', 'Signature') }}
              </origam-title>

              <origam-code
                :code="displayDoc?.composable?.signature"
                lang="typescript"
                copyable
                class="component-composable__code"
              />

              <origam-title
                tag="h3"
                class="component-composable__sub-title"
              >
                {{ t('components.detail.composable.usage_label', 'Usage') }}
              </origam-title>

              <origam-code
                :code="displayDoc?.composable?.usageCode"
                lang="vue"
                copyable
                class="component-composable__code"
              />
            </div>
          </section>

        </catalog-band>

        <catalog-band
          v-if="hasStyle"
          id="section-style"
          :eyebrow="bands['section-style'].eyebrow"
          :title="bands['section-style'].title"
          :lead="bands['section-style'].lead"
          data-cy="component-style"
        >
          <section
            v-if="hasCssVars"
            id="section-css-vars"
            class="component-subsection component-css-vars"
            aria-labelledby="component-css-vars-title"
            data-cy="component-css-vars"
          >
            <header class="component-subsection__header">
              <origam-title
                id="component-css-vars-title"
                tag="h3"
                class="component-subsection__title"
              >
                {{ t('components.detail.css_vars.title', 'CSS variables') }}
              </origam-title>
              <p class="component-subsection__desc">
                {{ t('components.detail.css_vars.desc', 'CSS custom properties exposed by this component. Override them to customise the component without losing theme compatibility.') }}
              </p>
            </header>

            <row-list
              :items="displayDoc?.cssVars ?? []"
              row-prefix="css-var-row"
              data-cy="component-css-vars-table"
            />
          </section>

          <section
            v-if="hasTokens"
            id="section-tokens"
            class="component-subsection component-tokens"
            aria-labelledby="component-tokens-title"
            data-cy="component-tokens"
          >
            <header class="component-subsection__header">
              <origam-title
                id="component-tokens-title"
                tag="h3"
                class="component-subsection__title"
              >
                {{ t('components.detail.tokens.title', 'Design tokens') }}
              </origam-title>
              <p class="component-subsection__desc">
                {{ t('components.detail.tokens.desc', 'Excerpt from this component\'s token declarations — the --origam-[component]---[property] variables, declared in its hand-maintained token sheet with no build step.') }}
              </p>
            </header>

            <row-list
              :items="displayDoc?.tokens?.excerpt ?? []"
              row-prefix="token-row"
              data-cy="component-tokens-table"
            />
          </section>

        </catalog-band>

        <catalog-band
          v-if="hasA11y"
          id="section-a11y"
          class="component-a11y"
          :eyebrow="bands['section-a11y'].eyebrow"
          :title="t('components.detail.a11y.title', 'Accessibility')"
          :lead="t('components.detail.a11y.desc', 'ARIA roles, keyboard navigation and focus management. Sourced from the real component template.')"
          data-cy="component-a11y"
        >

          <div class="component-a11y__body">
            <div
              v-if="displayDoc?.a11y?.roles?.length"
              class="component-a11y__block"
            >
              <origam-title
                tag="h3"
                class="component-a11y__sub-title"
              >
                {{ t('components.detail.a11y.roles_label', 'ARIA roles') }}
              </origam-title>

              <div class="component-a11y__roles">
                <origam-chip
                  v-for="role in displayDoc?.a11y?.roles"
                  :key="role"
                  size="small"
                  color="primary"
                  pill
                  class="component-a11y__role-chip"
                >
                  {{ role }}
                </origam-chip>
              </div>
            </div>

            <div
              v-if="displayDoc?.a11y?.keyboard?.length"
              class="component-a11y__block"
            >
              <origam-title
                tag="h3"
                class="component-a11y__sub-title"
              >
                {{ t('components.detail.a11y.keyboard_label', 'Keyboard interactions') }}
              </origam-title>

              <origam-table
                border
                class="component-a11y__keyboard-table"
                :caption="t('components.detail.a11y.keyboard_label', 'Keyboard interactions')"
              >
                <thead>
                <tr>
                  <th
                    scope="col"
                    class="component-table__th"
                  >
                    {{ t('components.detail.a11y.col_key', 'Key') }}
                  </th>
                  <th
                    scope="col"
                    class="component-table__th"
                  >
                    {{ t('components.detail.a11y.col_action', 'Action') }}
                  </th>
                </tr>
                </thead>
                <tbody>
                <tr
                  v-for="kb in displayDoc?.a11y?.keyboard"
                  :key="kb.key"
                  class="component-table__row"
                >
                  <td class="component-table__td component-table__td--name">
                    <origam-kbd class="component-a11y__kbd">
                      {{ kb.key }}
                    </origam-kbd>
                  </td>
                  <td class="component-table__td component-table__td--desc">
                    {{ t(kb.actionKey, kb.actionFallback) }}
                  </td>
                </tr>
                </tbody>
              </origam-table>
            </div>

            <div
              v-if="displayDoc?.a11y?.notes?.length"
              class="component-a11y__block"
            >
              <origam-title
                tag="h3"
                class="component-a11y__sub-title"
              >
                {{ t('components.detail.a11y.notes_label', 'Notes') }}
              </origam-title>

              <origam-grid
                tag="ul"
                columns="1"
                gap="0.75rem"
                class="component-a11y__notes"
              >
                <origam-grid-item
                  v-for="note in displayDoc?.a11y?.notes"
                  :key="note.noteKey"
                  tag="li"
                  class="component-a11y__note"
                >
                  {{ t(note.noteKey, note.noteFallback) }}
                </origam-grid-item>
              </origam-grid>
            </div>
          </div>
        </catalog-band>

        <catalog-band
          v-if="hasPlayground"
          id="section-playground"
          class="component-playground"
          :eyebrow="bands['section-playground'].eyebrow"
          :title="t('components.detail.playground.title', 'Playground')"
          :lead="t('components.detail.playground.desc', 'Edit props live and see the component update in real time. The generated code snippet updates as you change values.')"
          data-cy="component-playground"
        >

          <p
            v-if="unavailableReasonText"
            class="component-preview__fallback"
            :data-cy="`preview-reason-${slug}`"
          >
            {{ unavailableReasonText }}
          </p>

          <client-only>
            <playground
              v-if="hostEntry && playgroundScene"
              v-model:scene="playgroundScene"
              :registry="hostEntry.registry"
              :theme="playgroundTheme"
              :mode="playgroundResolvedMode"
              embedded
              class="component-playground__engine"
              data-cy="component-playground-engine"
            >
              <template #toolbar>
                <origam-select
                  v-model="playgroundTheme"
                  :items="playgroundThemeItems"
                  :label="playgroundThemeLabel"
                  density="compact"
                  variant="outlined"
                  hide-details
                  class="component-playground__theme"
                  data-cy="component-playground-theme"
                />
                <origam-btn-toggle
                  v-model="playgroundMode"
                  mandatory
                  divided
                  variant="outlined"
                  size="small"
                  :aria-label="playgroundModeGroupLabel"
                  class="component-playground__mode"
                  data-cy="component-playground-mode"
                >
                  <origam-btn
                    v-for="mode in playgroundModeItems"
                    :key="mode.value"
                    :value="mode.value"
                    :prepend-icon="mode.icon"
                    :data-cy="`component-playground-mode-${mode.value}`"
                  >
                    <template #default>
                      {{ mode.label }}
                    </template>
                  </origam-btn>
                </origam-btn-toggle>
              </template>
            </playground>
            <template #fallback>
              <p
                class="component-preview__loading"
                :data-cy="`preview-loading-${slug}`"
              >
                {{ previewLoadingText }}
              </p>
            </template>
          </client-only>
        </catalog-band>

        <catalog-band
          v-if="hasExamples"
          id="section-examples"
          class="component-examples"
          :eyebrow="bands['section-examples'].eyebrow"
          :title="t('components.detail.examples.title', 'Examples')"
          :lead="t('components.detail.examples.desc', 'Ready-to-paste code snippets for your templates.')"
          data-cy="component-examples"
        >

          <div class="component-examples__list">
            <div
              v-for="example in displayDoc?.examples"
              :key="example.titleFallback"
              class="component-examples__item"
              :data-cy="`component-example-${example.titleFallback.toLowerCase().replace(/[^a-z0-9]/g, '-')}`"
            >
              <origam-title
                tag="h3"
                class="component-examples__item-title"
              >
                {{ t(example.titleKey, example.titleFallback) }}
              </origam-title>

              <origam-code
                :code="example.code"
                :lang="example.lang"
                copyable
                :line-numbers="true"
                class="component-examples__code"
              />
            </div>
          </div>
        </catalog-band>

        <catalog-band
          v-if="hasEcosystem"
          id="section-ecosystem"
          :eyebrow="bands['section-ecosystem'].eyebrow"
          :title="bands['section-ecosystem'].title"
          :lead="bands['section-ecosystem'].lead"
          data-cy="component-ecosystem"
        >
          <section
            v-if="hasFamily"
            id="section-family"
            class="component-subsection component-family"
            aria-labelledby="component-family-title"
            data-cy="component-family"
          >
            <header class="component-subsection__header">
              <origam-icon
                icon="mdi-view-grid-outline"
                size="16"
                class="component-ecosystem__icon"
                aria-hidden="true"
              />
              <origam-title
                id="component-family-title"
                tag="h3"
                class="component-subsection__title"
              >
                {{ t('components.detail.family.title', 'Family') }}
              </origam-title>
              <p
                class="component-ecosystem__count"
                data-cy="component-family-count"
              >
                {{ familyCountLabel }}
              </p>
            </header>

            <origam-grid
              tag="ul"
              columns="repeat(auto-fill, minmax(200px, 1fr))"
              gap="1rem"
              class="component-family__grid"
              data-cy="component-family-grid"
            >
              <origam-grid-item
                v-for="member in familyMembers"
                :key="member.slug"
                tag="li"
                class="component-family__item"
              >
                <nuxt-link
                  :to="localeHref(`/components/${member.slug}`)"
                  class="component-family__link"
                  :data-cy="`component-family-card-${member.slug}`"
                >
                  <origam-card
                    class="component-family__card"
                  >
                    <template #default>
                      <div class="component-family__card-inner">
                        <div class="component-family__card-head">
                          <origam-title
                            tag="h3"
                            class="component-family__card-name"
                          >
                            {{ member.name }}
                          </origam-title>

                          <origam-icon
                            icon="mdi-arrow-right"
                            size="16"
                            class="component-family__card-arrow"
                            aria-hidden="true"
                          />
                        </div>

                        <p class="component-family__card-desc">
                          {{ t(member.descriptionKey, member.descriptionFallback) }}
                        </p>
                      </div>
                    </template>
                  </origam-card>
                </nuxt-link>
              </origam-grid-item>
            </origam-grid>
          </section>

          <section
            v-if="hasRelated"
            id="section-related"
            class="component-subsection component-related"
            aria-labelledby="component-related-title"
            data-cy="component-related"
          >
            <header class="component-subsection__header">
              <origam-icon
                icon="mdi-link-variant"
                size="16"
                class="component-ecosystem__icon"
                aria-hidden="true"
              />
              <origam-title
                id="component-related-title"
                tag="h3"
                class="component-subsection__title"
              >
                {{ t('components.detail.related.title', 'Related elements') }}
              </origam-title>
              <p
                class="component-ecosystem__count"
                data-cy="component-related-count"
              >
                {{ relatedCountLabel }}
              </p>
            </header>

            <origam-grid
              tag="ul"
              columns="repeat(auto-fill, minmax(200px, 1fr))"
              gap="1rem"
              class="component-related__grid"
              data-cy="component-related-grid"
            >
              <origam-grid-item
                v-for="item in relatedItems"
                :key="item.slug"
                tag="li"
                class="component-related__item"
              >
                <nuxt-link
                  :to="localeHref(item.kind === 'directive' ? `/directives/${item.slug}` : `/components/${item.slug}`)"
                  class="component-related__link"
                  :aria-label="`${item.name} — ${t(item.descriptionKey, item.descriptionFallback)}`"
                  :data-cy="`component-related-card-${item.slug}`"
                >
                  <origam-card
                    class="component-related__card"
                  >
                    <template #default>
                      <div class="component-related__card-inner">
                        <div class="component-related__card-head">
                          <origam-chip
                            :color="item.kind === 'directive' ? 'secondary' : 'primary'"
                            size="x-small"
                            pill
                            class="component-related__kind-chip"
                          >
                            {{
                              item.kind === 'directive' ? t('components.detail.related.kind_directive', 'directive') : t('components.detail.related.kind_component', 'component')
                            }}
                          </origam-chip>
                        </div>

                        <origam-title
                          tag="h3"
                          class="component-related__card-name"
                        >
                          {{ item.name }}
                        </origam-title>

                        <p class="component-related__card-desc">
                          {{ t(item.descriptionKey, item.descriptionFallback) }}
                        </p>
                      </div>
                    </template>
                  </origam-card>
                </nuxt-link>
              </origam-grid-item>
            </origam-grid>
          </section>

          <section
            v-show="hasRelatedCategories"
            id="section-cross-categories"
            class="component-subsection component-cross-categories"
            aria-labelledby="component-cross-categories-title"
            data-cy="component-cross-categories"
          >
            <header class="component-subsection__header">
              <origam-icon
                icon="mdi-layers-outline"
                size="16"
                class="component-ecosystem__icon"
                aria-hidden="true"
              />
              <origam-title
                id="component-cross-categories-title"
                tag="h3"
                class="component-subsection__title"
              >
                {{ t('components.detail.cross_categories.title', 'In the other categories') }}
              </origam-title>
              <p
                class="component-ecosystem__count"
                data-cy="component-cross-categories-count"
              >
                {{ crossCountLabel }}
              </p>
            </header>

            <catalog-related-categories
              kind="component"
              :slug="slug"
            />
          </section>
        </catalog-band>

        <origam-container
          v-if="tocSections.length === 0"
          class="home-container"
        >
          <section
            class="component-no-doc"
            aria-labelledby="component-no-doc-title"
            data-cy="component-no-doc"
          >
            <origam-card
              class="component-no-doc__card"
            >
              <template #default>
                <div class="component-no-doc__inner">
                  <origam-icon
                    icon="mdi-book-open-page-variant-outline"
                    color="primary"
                    class="component-no-doc__icon"
                    aria-hidden="true"
                  />

                  <origam-title
                    id="component-no-doc-title"
                    tag="h2"
                    class="component-no-doc__title"
                  >
                    {{ t('components.detail.no_doc.title', 'Documentation coming soon') }}
                  </origam-title>

                  <p class="component-no-doc__desc">
                    {{
                      t('components.detail.no_doc.desc', 'The detailed API reference for this component is being written. In the meantime, the source on GitHub is the reference.')
                    }}
                  </p>
                </div>
              </template>
            </origam-card>
          </section>
        </origam-container>
      </catalog-fiche>

      <origam-container class="home-container">
        <catalog-prev-next
          kind="component"
          :slug="slug"
        />
      </origam-container>
    </template>
  </article>
</template>

<script setup lang="ts">
  import { computed, reactive, ref, shallowRef, watch, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  import { Playground, PlaygroundSceneNode } from '@origam/playground/components'
  import { catalogNameOfTag } from '@origam/playground/catalog'
  import { useTheme } from 'origam/composables'
  import { COLOR_MODE } from 'origam/enums'
  import type { TMode } from 'origam/types'
  import type { IPlaygroundScene } from '@origam/playground/interfaces'
  import { useT } from '~/composables/useT'
  import { useCopy } from '~/composables/useCopy'
  import { useReferenceDoc } from '~/composables/useApiReference'
  import { useCatalogRelatedCategories } from '~/composables/useCatalogRelatedCategories'
  import { usePlaygroundHost } from '~/composables/usePlaygroundHost'
  import {
    COMPONENT_PLAYGROUND_OVERLAY_ATTACH,
    PLAYGROUND_HOST_MODES,
    PLAYGROUND_HOST_THEMES,
    PLAYGROUND_RENDERED_BY_PARENT_TEXT,
    PLAYGROUND_UNAVAILABLE_REASONS
  } from '~/consts/playground-host.const'
  import type { IPlaygroundHostEntry } from '~/interfaces/playground-host.interface'
  import { withVariant } from '~/utils/playground-host.util'
  import { isCallableType, propCopyAttr, referenceTypePath } from '~/utils/reference-row.util'
  import { anatomyMarkerNums, anatomySlotZones } from '~/utils/anatomy-slot.util'
  import { useLocaleHref } from '~/composables/useLocaleHref'
  import { githubSourceUrl } from '~/utils/github-source.util'
  import type { IComponentDoc } from '~/interfaces/components-catalog.interface'
  import type { IReferenceRow } from '~/interfaces/reference-row.interface'

  const { t, tn } = useT()
  const { localeHref } = useLocaleHref()

  const rowDescription = (item: IReferenceRow): string => (
    (item.descriptionKey ? t(item.descriptionKey, item.descriptionFallback) : item.descriptionFallback) ?? ''
  ).trim()
  const route = useRoute()
  const { copy: copyText, copied: importCopied } = useCopy()

  /** Narrows a row's `type` to the structured chip+link shape, for the emits table. */
  function isTypeRefOf (type: IReferenceRow['type']): type is { label: string; slug: string; kind: 'primitive' | 'type' | 'enum' } {
    return !!type && typeof type === 'object'
  }

  const slug = computed(() => route.params.slug as string)

  const { data: displayDoc } = await useReferenceDoc<IComponentDoc>('component', slug)
  const relatedProps = reactive({ kind: 'component' as const, slug })
  const { hasRelated: hasRelatedCategories, groups: relatedCategoryGroups } = useCatalogRelatedCategories(relatedProps)

  const catalogEntry = computed(() => displayDoc.value)

  const parentSlug = computed(() => displayDoc.value?.parentSlug ?? null)
  const { data: parentEntry } = await useReferenceDoc<IComponentDoc>('component', parentSlug)

  const hasProps = computed(() => (displayDoc.value?.props?.length ?? 0) > 0)
  const hasEmits = computed(() => (displayDoc.value?.emits?.length ?? 0) > 0)
  const hasSlots = computed(() => (displayDoc.value?.slots?.length ?? 0) > 0)

  /*********************************************************
   * Slots → schéma (§4.3)
   *
   * @description
   * Chaque slot pointe la zone de l'anatomie où son contenu ira, déduite du
   * snippet annoté (`anatomySlotZones`). Survol ou focus d'une ligne : la zone
   * s'allume sur le schéma posé à côté de la liste (et dans la légende) ; au
   * doigt, le bouton « Zone n » fait la même chose.
   ********************************************************/
  const slotZones = computed(() => anatomySlotZones(displayDoc.value?.anatomy?.code ?? '', displayDoc.value?.anatomy?.legend ?? [], anatomyMarkerNums(displayDoc.value?.anatomy?.svg ?? '')))
  const hasSlotZones = computed(() => !!displayDoc.value?.anatomy?.svg && Object.keys(slotZones.value).length > 0)
  const activeSlot = ref<string | null>(null)
  const activeZoneNums = computed(() => (activeSlot.value ? slotZones.value[activeSlot.value] ?? [] : []))
  const slotSchemaRef = ref<HTMLElement | null>(null)

  const slotZoneLabel = (slot: string) => {
    const nums = slotZones.value[slot] ?? []

    return t(nums.length > 1 ? 'components.detail.slots.zones_label' : 'components.detail.slots.zone_label', nums.length > 1 ? 'Zones {nums}' : 'Zone {nums}', { nums: nums.join(', ') })
      .replace('{nums}', nums.join(', '))
  }

  const slotZoneAriaLabel = (slot: string) =>
    t('components.detail.slots.zone_aria', '{zones}: where #{slot} renders in the anatomy diagram', { slot, zones: slotZoneLabel(slot) })
      .replace('{slot}', slot).replace('{zones}', slotZoneLabel(slot))

  const handleSlotHover = (event: MouseEvent) => {
    const row = (event.target as HTMLElement | null)?.closest('.prop-list__item')
    const slot = row?.querySelector<HTMLElement>('[data-slot]')?.dataset.slot

    activeSlot.value = slot && slotZones.value[slot] ? slot : null
  }

  /* Sens inverse : toucher une pastille du schéma sélectionne la première ligne de slot qui la porte. */
  const handleSchemaClick = (event: MouseEvent) => {
    const label = (event.target as Element | null)?.closest('circle, text')
    const marker = label?.tagName.toLowerCase() === 'circle' ? label.nextElementSibling : label
    const num = Number(marker?.textContent?.trim())
    const slot = Object.keys(slotZones.value).find(name => slotZones.value[name].includes(num))

    if (slot) activeSlot.value = slot
  }

  // Le SVG arrive en v-html : ses pastilles (cercle + numéro) sont allumées à la main.
  watch([activeZoneNums, slotSchemaRef], ([nums, root]) => {
    if (!root) return

    root.querySelectorAll('text').forEach((label) => {
      const isActive = nums.includes(Number(label.textContent?.trim()))
      const marker = label.previousElementSibling?.tagName.toLowerCase() === 'circle' ? label.previousElementSibling : null

      label.classList.toggle('is-zone-active', isActive)
      marker?.classList.toggle('is-zone-active', isActive)
    })
  }, { flush: 'post' })
  const hasExamples = computed(() => (displayDoc.value?.examples?.length ?? 0) > 0)
  const hasFamily = computed(() =>
    (displayDoc.value?.family?.length ?? 0) > 0 ||
    (catalogEntry.value?.family?.length ?? 0) > 0
  )
  const hasRelated = computed(() => (displayDoc.value?.related?.length ?? 0) > 0)
  const hasAnatomy = computed(() => !!displayDoc.value?.anatomy?.svg || (displayDoc.value?.anatomy?.legend?.length ?? 0) > 0)
  const hasCssVars = computed(() => (displayDoc.value?.cssVars?.length ?? 0) > 0)
  const hasExposed = computed(() => (displayDoc.value?.exposed?.length ?? 0) > 0)
  const hasComposable = computed(() => !!displayDoc.value?.composable)
  const hasA11y = computed(() => {
    const a11y = displayDoc.value?.a11y

    return !!a11y && ((a11y.roles?.length ?? 0) + (a11y.keyboard?.length ?? 0) + (a11y.notes?.length ?? 0)) > 0
  })
  const hasTokens = computed(() => (displayDoc.value?.tokens?.excerpt?.length ?? 0) > 0)
  /* Le moteur du playground monte n'importe quel composant du catalogue
     (219) : la section existe dès que le tag de la fiche y est connu. */
  const playgroundComponentName = computed(() => catalogNameOfTag(componentTag.value) ?? null)
  const hasPlayground = computed(() => !!playgroundComponentName.value)
  const hasPreview = computed(() => (displayDoc.value?.previewVariants?.length ?? 0) > 0)

  const familyMembers = computed(() =>
    displayDoc.value?.family ?? catalogEntry.value?.family ?? []
  )
  const relatedItems = computed(() => displayDoc.value?.related ?? [])

  /*********************************************************
   * Écosystème — compteurs en toutes lettres (§4.8)
   *
   * @description
   * Chaque bloc dit combien il porte, dans une phrase et non dans une puce :
   * « 2 composants livrés avec Card », « 24 références sur 4 catégories ».
   ********************************************************/
  const familyCountLabel = computed(() => tn('components.detail.family.count', familyMembers.value.length, {
    one: '{count} component shipped with this one',
    other: '{count} components shipped with this one'
  }))
  const relatedCountLabel = computed(() => tn('components.detail.related.count', relatedItems.value.length, {
    one: '{count} element from another family that works alongside it',
    other: '{count} elements from other families that work alongside it'
  }))
  const crossCountLabel = computed(() => {
    const groups = relatedCategoryGroups.value
    const references = groups.reduce((sum, group) => sum + Number(group.count), 0)
    const refs = tn('components.detail.cross_categories.references', references, { one: '{count} reference', other: '{count} references' })
    const categories = tn('components.detail.cross_categories.categories', groups.length, { one: '{count} category', other: '{count} categories' })

    return t('components.detail.cross_categories.summary', '{refs} across {categories}', { refs, categories })
      .replace('{refs}', refs).replace('{categories}', categories)
  })

  const componentName = computed(() => displayDoc.value?.name ?? catalogEntry.value?.name ?? slug.value)
  const componentTag = computed(() => displayDoc.value?.tag ?? `origam-${ slug.value }`)
  const componentCategory = computed(() => displayDoc.value?.category ?? catalogEntry.value?.category ?? '')
  const componentDescKey = computed(() => displayDoc.value?.descriptionKey ?? catalogEntry.value?.descriptionKey ?? '')
  const componentDescFallback = computed(() => displayDoc.value?.descriptionFallback ?? catalogEntry.value?.descriptionFallback ?? '')

  const sourceUrl = computed(() => githubSourceUrl(`packages/ds/src/components/${componentName.value}/Origam${componentName.value}.vue`))

  const importStatement = computed(() => `import { Origam${ componentName.value } } from 'origam'`)

  const copyImport = () => copyText(importStatement.value)

  const sanitizeAnatomyHtml = (html: string) =>
    html.replace(/<(?!\/?code>)/gi, '&lt;')

  /* ── Bandes de la fiche ───────────────────────────────────────────── */
  const hasApi = computed(() => hasProps.value || hasSlots.value || hasEmits.value || hasExposed.value || hasComposable.value)
  const hasStyle = computed(() => hasCssVars.value || hasTokens.value)
  const hasEcosystem = computed(() => hasFamily.value || hasRelated.value || hasRelatedCategories.value)

  /* En-tête de chaque bande : l'eyebrow nomme la bande, il est aussi l'entrée du sommaire. */
  const bands = computed(() => ({
    'section-preview': {
      eyebrow: t('components.detail.preview.eyebrow', 'Preview'),
      title: t('components.detail.preview.title', 'Variants, rendered live'),
      lead: t('components.detail.preview.desc', 'The documented variants of this component, mounted by the same engine as the playground.')
    },
    'section-anatomy': { eyebrow: t('components.detail.anatomy.eyebrow', 'Structure') },
    'section-api': {
      eyebrow: t('components.detail.api.eyebrow', 'API'),
      title: t('components.detail.api.title', 'Props, slots, events'),
      lead: t('components.detail.api.desc', 'What the component accepts, emits and exposes.')
    },
    'section-style': {
      eyebrow: t('components.detail.style.eyebrow', 'Style'),
      title: t('components.detail.style.title', 'CSS variables and tokens'),
      lead: t('components.detail.style.desc', 'What a theme can override when no prop is enough.')
    },
    'section-a11y': { eyebrow: t('components.detail.a11y.eyebrow', 'Accessibility') },
    'section-playground': { eyebrow: t('components.detail.playground.eyebrow', 'Try it') },
    'section-examples': { eyebrow: t('components.detail.examples.eyebrow', 'Usage') },
    'section-ecosystem': {
      eyebrow: t('components.detail.ecosystem.eyebrow', 'Ecosystem'),
      title: t('components.detail.ecosystem.title', 'Family and neighbours'),
      lead: t('components.detail.ecosystem.desc', 'The components that ship alongside this one, and the elements it works with.')
    }
  }))

  const tocSections = computed(() => {
    const present: [string, boolean][] = [
      ['section-preview', hasPreview.value],
      ['section-anatomy', hasAnatomy.value],
      ['section-api', hasApi.value],
      ['section-style', hasStyle.value],
      ['section-a11y', hasA11y.value],
      ['section-playground', hasPlayground.value],
      ['section-examples', hasExamples.value],
      ['section-ecosystem', hasEcosystem.value]
    ]
    return present.filter(([, shown]) => shown).map(([id]) => ({ id, label: bands.value[id as keyof typeof bands.value].eyebrow }))
  })

  /* ── Aperçu live ──────────────────────────────────────────────────── */
  const variantSlugOf = (label: string): string => label.replace(/\s+/g, '-')

  /*********************************************************
   * Playground (lot E, #1145)
   *
   * @description
   * Le moteur du playground remplace l'ancien aperçu (`ComponentLivePreview`) :
   * mêmes snippets que l'ancienne table d'adaptateurs, mais un registre, une
   * scène éditable, un panneau Code et un log d'emits. Chargé côté client
   * seulement (`usePlaygroundHost` : ids de scène aléatoires), au montage et à
   * chaque changement de fiche.
   *
   * Le thème et le mode de la preview sont ceux du site au montage, puis
   * pilotés par la barre d'outils du playground — ils ne changent jamais le
   * thème du site lui-même.
   ********************************************************/
  const host = usePlaygroundHost({ overlayAttach: COMPONENT_PLAYGROUND_OVERLAY_ATTACH })
  const hostEntry = shallowRef<IPlaygroundHostEntry | null>(null)
  const playgroundScene = ref<IPlaygroundScene | null>(null)

  const loadPlayground = async () => {
    const name = playgroundComponentName.value
    hostEntry.value = null
    playgroundScene.value = null
    if (!name) return
    const entry = await host.load(name, { slotContent: displayDoc.value?.playground?.defaultSlotContent })
    if (entry?.componentName !== playgroundComponentName.value) return
    hostEntry.value = entry
    playgroundScene.value = entry.createScene()
  }

  watch(playgroundComponentName, () => {
    if (import.meta.client) loadPlayground()
  })

  const unavailableReasonText = computed(() => {
    const name = playgroundComponentName.value
    const parent = hostEntry.value?.renderedByParent
    if (parent) return t(PLAYGROUND_RENDERED_BY_PARENT_TEXT.key, PLAYGROUND_RENDERED_BY_PARENT_TEXT.fallback.replace('{parent}', parent), { parent })
    const reason = name ? PLAYGROUND_UNAVAILABLE_REASONS[name] : undefined
    return reason && !hostEntry.value?.hasSnippet ? t(reason.key, reason.fallback) : ''
  })

  const previewLoadingText = computed(() => t('components.detail.preview.loading', 'Rendering the live preview…'))

  /*
   * Theme: the site's own at mount, then driven by the toolbar. Mode: `auto`
   * (follow the site) until the Light / Dark / Auto group says otherwise
   * (#1173). Neither ever changes the site itself.
   */
  const { theme: siteTheme, resolvedMode: siteMode } = useTheme()
  const playgroundTheme = ref<string>(siteTheme.value)
  const playgroundMode = ref<TMode>(COLOR_MODE.AUTO)
  const playgroundResolvedMode = computed<TMode>(() =>
    playgroundMode.value === COLOR_MODE.AUTO ? siteMode.value : playgroundMode.value
  )

  const playgroundThemeItems = computed(() =>
    PLAYGROUND_HOST_THEMES.map(theme => ({ title: t(theme.labelKey, theme.labelFallback), value: theme.key }))
  )
  const playgroundThemeLabel = computed(() => t('components.playground.theme_label', 'Preview theme'))
  const playgroundModeItems = computed(() =>
    PLAYGROUND_HOST_MODES.map(mode => ({ value: mode.value, icon: mode.icon, label: t(mode.labelKey, mode.labelFallback) }))
  )
  const playgroundModeGroupLabel = computed(() => t('components.playground.mode_label', 'Preview mode'))

  /*********************************************************
   * Hero preview band
   *
   * @description
   * Les variantes CURATÉES de la fiche (`previewVariants`, en base), rendues
   * par le même moteur : chaque variante est le snippet par défaut du
   * composant, avec ses props et son texte de slot posés sur l'instance
   * documentée (`withVariant`). Une raison « ne peut pas se rendre seul » ne
   * s'applique jamais ici : ces variantes, elles, se rendent.
   ********************************************************/
  const heroVariants = computed(() => {
    const entry = hostEntry.value
    const name = playgroundComponentName.value
    const base = entry ? entry.createScene().roots : []
    return (displayDoc.value?.previewVariants ?? []).map(variant => ({
      label: variant.label,
      roots: name
        ? withVariant(base, name, { ...variant.props, ...(variant.ariaLabel ? { 'aria-label': variant.ariaLabel } : {}) }, variant.slotContent)
        : []
    }))
  })

  onMounted(() => {
    loadPlayground()
  })

  /* ── SEO ──────────────────────────────────────────────────────────── */
  useSeoMeta({
    title: () => t('components.detail.meta.title', `${ componentName.value } · origam components`, { name: componentName.value }),
    description: () => t(componentDescKey.value, componentDescFallback.value),
    ogTitle: () => t('components.detail.meta.title', `${ componentName.value } · origam components`, { name: componentName.value }),
    ogDescription: () => t(componentDescKey.value, componentDescFallback.value)
  })
</script>

<style scoped lang="scss">
  /* ── NOT FOUND + LAYOUT ───────────────────────────────────── */
  .component-detail {
    display: flex;
    flex-direction: column;
    min-block-size: 60vh;

  }

  .component-detail-not-found {
    &__inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--origam-space---6, 1.5rem);
      padding-block: var(--origam-space---24, 6rem);
      text-align: center;
    }

    &__title {
      display: block;
      font-size: var(--origam-font-size---section, 2rem);
      font-weight: var(--origam-font__weight---bold, 700);
      color: var(--origam-color__text---primary);
      margin: 0;
    }

    &__desc {
      margin: 0;
      font-size: var(--origam-font__size---lg, 1rem);
      color: var(--origam-color__text---secondary);
      display: flex;
      align-items: center;
      gap: var(--origam-space---2, 0.5rem);
      flex-wrap: wrap;
      justify-content: center;
    }

    &__slug-code {
      display: inline-flex;
    }
  }

  /* ── HERO ──────────────────────────────────────────────────── */
  .component-hero {
      &__chips {
          display: flex;
          align-items: center;
          gap: var(--origam-space---2, 0.5rem);
          flex-wrap: wrap;
      }

    &__category-chip {
      font-family: var(--origam-font__family---mono, monospace);
      font-size: 0.625rem;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }

    &__status-chip {
      font-size: var(--origam-font__size---sm, 0.75rem);
    }

    &__bottom {
      display: flex;
      align-items: center;
      gap: var(--origam-space---4, 1rem);
      flex-wrap: wrap;
    }

    &__actions {
      display: flex;
      gap: var(--origam-space---2, 0.5rem);
      flex-wrap: wrap;
    }

    &__import {
      font-family: var(--origam-font__family---mono, monospace);
      font-size: var(--origam-font__size---sm, 0.75rem);
      border: 1px solid var(--origam-color__border---default);
      background: var(--origam-color__surface---sunken);
      border-radius: var(--origam-radius---btn, 4px);
      white-space: nowrap;
      --origam-btn---font-size: var(--origam-font__size---sm, 0.75rem);

      &-text {
        font-family: var(--origam-font__family---mono, monospace);
        font-size: var(--origam-font__size---sm, 0.75rem);
        overflow: hidden;
        text-overflow: ellipsis;
        max-inline-size: 40ch;

        @media (max-width: 768px) {
          display: none;
        }
      }
    }

    &__preview {
      &-stage {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--origam-space---4, 1rem);
        padding: var(--origam-space---12, 3rem) var(--origam-space---8, 2rem);
        border-radius: var(--origam-radius---card, 4px);
        border: 1px dashed var(--origam-color__border---default);
        background: color-mix(in srgb, var(--origam-color__surface---sunken) 60%, transparent);
        flex-wrap: wrap;
        row-gap: var(--origam-space---5, 1.25rem);

        @media (max-width: 768px) {
          padding: var(--origam-space---8, 2rem) var(--origam-space---4, 1rem);
        }
      }

      &-variant {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--origam-space---2, 0.5rem);

        &-label {
          font-size: 0.625rem;
          font-weight: 600;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: var(--origam-color__text---tertiary);
        }
      }
    }  }

  /* ── ToC ──────────────────────────────────────────────────── */
  /* ── SECTION COMMON ───────────────────────────────────────── */
  .component-subsection {
    &__header {
      margin-block-end: 14px;
    }

    &__title {
      display: block;
      margin: 0;
      font-size: 1.1875rem;
      font-weight: 700;
      color: var(--origam-color__text---ink);
    }

    &__desc {
      margin: 6px 0 0;
      font-size: var(--origam-font__size---md, 0.875rem);
      color: var(--origam-color__text---secondary);
      line-height: 1.6;
      max-inline-size: 60ch;
    }

    & + & {
      margin-block-start: 14px;
    }
  }

  /* ── ÉCOSYSTÈME : titre + compteur en toutes lettres (§4.8) ── */
  .component-subsection__header:has(.component-ecosystem__icon) {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--origam-space---1, 0.25rem) var(--origam-space---2, 0.625rem);
  }

  .component-ecosystem {
    &__icon {
      inline-size: 22px;
      block-size: 22px;
      padding: 3px;
      border-radius: var(--origam-radius---md, 7px);
      background: var(--origam-color__action--primary---bgSubtle);
      color: var(--origam-color__action--primary---fgSubtle);
      flex: none;
    }

    &__count {
      margin: 0;
      font-size: var(--origam-font__size---sm, 0.8125rem);
      color: var(--origam-color__text---secondary);
    }
  }

  /* ── TABLES (anatomy + a11y keyboard + tokens — conservés) ── */
  .component-tokens__table,
  .component-a11y__keyboard-table {
    inline-size: 100%;
    overflow-x: auto;
    display: block;
  }

  .component-table {
    &__th {
      text-align: left;
      font-size: var(--origam-font__size---sm, 0.75rem);
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--origam-color__text---tertiary);
      padding-block: var(--origam-space---3, 0.75rem);
      padding-inline: var(--origam-space---4, 1rem);
      white-space: nowrap;
    }

    &__row {
      vertical-align: top;

      &:hover {
        background: var(--origam-color__action--primary---bgSubtle);
      }
    }

    &__td {
      padding-block: var(--origam-space---3, 0.75rem);
      padding-inline: var(--origam-space---4, 1rem);
      font-size: var(--origam-font__size---md, 0.875rem);
      line-height: 1.6;
      color: var(--origam-color__text---primary);
      vertical-align: top;
      border-block-start: 1px solid var(--origam-color__border---subtle);

      &--name {
        white-space: nowrap;
      }

      &--type {
        max-inline-size: 20rem;

        @media (max-width: 768px) {
          max-inline-size: 14rem;
        }
      }

      &--default {
        white-space: nowrap;
      }

      &--desc {
        color: var(--origam-color__text---secondary);
      }
    }

    &__code {
      display: inline-flex;
      max-inline-size: 100%;
    }
  }

  /* ── PROP-LIST — layout de type "property list" (Radix/VueDocs pattern) */
  .prop-list {
    margin: 0;
    padding: 0;
    border: 1px solid var(--origam-color__border---default);
    border-radius: var(--origam-radius---lg, 8px);
    overflow: hidden;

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
    }

    &__undocumented {
      font-style: italic;
      color: var(--origam-color__text---secondary);
    }

    &__dt {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: var(--origam-space---2, 0.5rem);
      min-block-size: 1.75rem;
    }

    &__name-btn {
      padding: 0;
      gap: var(--origam-space---1, 0.25rem);
      --origam-btn---font-size: var(--origam-font__size---md, 0.875rem);
      font-weight: 600;
      color: var(--origam-color__text---primary);
    }

    &__name-mono {
      font-family: var(--origam-font__family---mono, monospace);
      font-size: var(--origam-font__size---md, 0.875rem);
      font-weight: 600;
      color: var(--origam-color__text---primary);
    }

    &__copy-icon {
      margin-inline-start: var(--origam-space---2, 0.5rem);
      opacity: 0;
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
      white-space: nowrap;
    }

    &__dd {
      margin: 0;
      font-size: var(--origam-font__size---md, 0.875rem);
      line-height: 1.6;
      color: var(--origam-color__text---secondary);
      padding-inline-start: 0;
    }

    &__slot-props-code,
    &__cssvar-name-code,
    &__exposed-type-code {
      display: inline-flex;
      max-inline-size: 100%;
    }
  }

  /* ── ANATOMY ──────────────────────────────────────────────── */
  .component-anatomy {
    &__figure {
      display: flex;
      flex-direction: column;
      gap: var(--origam-space---4, 1rem);
      margin-block-end: var(--origam-space---6, 1.5rem);
    }

    &__svg-wrap {
      border-radius: var(--origam-radius---card, 4px);
      border: 1px solid var(--origam-color__border---default);
      background: var(--origam-color__surface---sunken);
      overflow: hidden;
      padding: var(--origam-space---6, 1.5rem);
    }

    &__svg {
      inline-size: 100%;
      max-inline-size: 700px;
      display: block;
      margin-inline: auto;
      font-family: var(--origam-font__family---mono, monospace);
    }

    &__figcaption {
      font-size: var(--origam-font__size---sm, 0.75rem);
      color: var(--origam-color__text---secondary);
      text-align: center;
      line-height: 1.55;

      :deep(code) {
        font-size: 0.9em;
        padding: 1px 5px;
        border-radius: var(--origam-radius---sm, 2px);
        background: var(--origam-color__surface---sunken);
        border: 1px solid var(--origam-color__border---subtle);
        color: var(--origam-color__action--primary---fgSubtle);
      }
    }

    &__legend {
      margin: 0;
      padding: 0;
      border: 1px solid var(--origam-color__border---default);
      border-radius: var(--origam-radius---lg, 8px);
      overflow: hidden;

      @media (max-width: 768px) {
        :deep(.origam-grid) {
          grid-template-columns: 1fr;
        }
      }

      &-item {
        padding: var(--origam-space---4, 1rem) var(--origam-space---4, 1rem) var(--origam-space---3, 0.75rem);
        border-block-end: 1px solid var(--origam-color__border---subtle);
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---2, 0.5rem);
        transition: background 100ms;

        &:last-child {
          border-block-end: none;
        }

        &:hover {
          background: var(--origam-color__action--primary---bgSubtle);
        }
      }

      &-dt {
        display: flex;
        align-items: center;
        gap: var(--origam-space---3, 0.75rem);
      }

      &-class {
        font-family: var(--origam-font__family---mono, monospace);
        font-size: var(--origam-font__size---md, 0.875rem);
        font-weight: 600;
        color: var(--origam-color__action--primary---fgSubtle);
      }

      &-desc {
        margin: 0;
        padding-inline-start: calc(22px + var(--origam-space---3, 0.75rem));
        font-size: var(--origam-font__size---md, 0.875rem);
        color: var(--origam-color__text---secondary);
        line-height: 1.6;

        :deep(code) {
          font-size: 0.85em;
          padding: 1px 5px;
          border-radius: var(--origam-radius---sm, 2px);
          background: var(--origam-color__action--primary---bgSubtle);
          color: var(--origam-color__action--primary---fgSubtle);
        }
      }
    }

    &__marker {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      inline-size: 22px;
      block-size: 22px;
      border-radius: 50%;
      background: var(--origam-color__action--primary---bg);
      color: var(--origam-color__action--primary---fg);
      font-family: var(--origam-font__family---mono, monospace);
      font-size: 0.625rem;
      font-weight: 700;
      font-style: normal;
      flex-shrink: 0;
      line-height: 1;
    }
  }

  /* ── SLOTS → SCHÉMA (§4.3) ───────────────────────────────── */
  .component-slots {
    &__layout {
      display: grid;
      gap: var(--origam-space---4, 1rem);

      &--with-schema {
        @media (min-width: 64rem) {
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
          align-items: start;
        }
      }
    }

    &__zone {
      margin-inline-start: auto;
    }

    &__no-zone {
      margin-inline-start: auto;
      font-size: var(--origam-font__size---sm, 0.75rem);
      color: var(--origam-color__text---tertiary);
    }

    &__name--active {
      box-shadow: inset 3px 0 0 var(--origam-color__action--primary---bg);
    }

    &__layout :deep(.prop-list__item:has(.component-slots__name--active)) {
      background: var(--origam-color__action--primary---bgSubtle);
    }

    &__schema {
      position: sticky;
      inset-block-start: var(--origam-space---20, 5rem);
      display: grid;
      gap: var(--origam-space---2, 0.5rem);
      margin: 0;
      padding: var(--origam-space---3, 0.75rem);
      border: 1px solid var(--origam-color__border---default);
      border-radius: var(--origam-radius---lg, 8px);
      background: var(--origam-color__surface---raised);

      // Sous 64rem le schéma passe au-dessus de la liste (il la précède dans le DOM) et reste collé sous la
      // barre : un tap plus bas dans la liste doit allumer une zone que l'on voit.
      @media (max-width: 63.99rem) {
        z-index: 1;
        inset-block-start: calc(var(--origam-space---20, 5rem) + var(--origam-space---10, 2.5rem));
      }

      &--active :deep(:is(circle, text)) {
        transition: opacity 120ms;
      }

      &--active :deep(:is(circle, text):not(.is-zone-active)) {
        opacity: 0.25;
      }

      :deep(:is(circle, text)) {
        cursor: pointer;
      }

      :deep(circle.is-zone-active) {
        stroke: var(--origam-color__sun---500, currentColor);
        stroke-width: 4px;
      }
    }

    &__svg {
      inline-size: 100%;
      block-size: auto;
    }

    &__schema-caption {
      font-size: var(--origam-font__size---sm, 0.75rem);
      color: var(--origam-color__text---secondary);
    }
  }

  .component-anatomy__legend-item--active {
    background: var(--origam-color__action--primary---bgSubtle);
    box-shadow: inset 3px 0 0 var(--origam-color__action--primary---bg);
  }

  @media (prefers-reduced-motion: reduce) {
    .component-slots__schema--active :deep(:is(circle, text)) {
      transition: none;
    }
  }

  /* ── A11Y ─────────────────────────────────────────────────── */
  .component-a11y {
    &__body {
      display: flex;
      flex-direction: column;
      gap: var(--origam-space---8, 2rem);
    }

    &__block {
      display: flex;
      flex-direction: column;
      gap: var(--origam-space---4, 1rem);
    }

    &__sub-title {
      display: block;
      font-size: var(--origam-font__size---sm, 0.75rem);
      font-weight: 700;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: var(--origam-color__text---tertiary);
      margin: 0;
    }

    &__roles {
      display: flex;
      flex-wrap: wrap;
      gap: var(--origam-space---2, 0.5rem);
    }

    &__role-chip {
      font-family: var(--origam-font__family---mono, monospace);
    }

    &__notes {
      padding-inline-start: var(--origam-space---5, 1.25rem);
      margin: 0;
      list-style: disc;
    }

    &__note {
      font-size: var(--origam-font__size---md, 0.875rem);
      line-height: 1.65;
      color: var(--origam-color__text---secondary);
    }

    &__kbd {
      font-size: var(--origam-font__size---sm, 0.75rem);
    }
  }

  /* ── COMPOSABLE ───────────────────────────────────────────── */
  .component-composable {
    &__body {
      display: flex;
      flex-direction: column;
      gap: var(--origam-space---4, 1rem);
    }

    &__sub-title {
      display: block;
      font-size: var(--origam-font__size---lg, 1rem);
      font-weight: var(--origam-font__weight---semibold, 600);
      color: var(--origam-color__text---primary);
      margin: 0;
    }

    &__code {
      inline-size: 100%;
    }
  }

  /* ── PLAYGROUND ───────────────────────────────────────────── */
  .component-playground {
    &__engine {
      --pg---height: var(--component-playground__engine---height, 44rem);

      border: 1px solid var(--origam-color__border---default);
      border-radius: var(--origam-radius---lg, 12px);
      overflow: hidden;

      /*
       * `contain: layout` makes the preview stage the CONTAINING BLOCK for any
       * `position: fixed` descendant — per the CSS spec, not a hack.
       * `<OrigamOverlay>`'s root is `position: fixed; inset: 0` by default;
       * an overlay rendered in place via `attach`
       * (`COMPONENT_PLAYGROUND_OVERLAY_ATTACH`) would otherwise stay a DOM
       * descendant of the stage while painting against the viewport (#945).
       */
      :deep(.pg-preview__stage) {
        contain: layout;
      }
    }

    &__theme {
      flex: 0 1 var(--component-playground__theme---inline-size, 11rem);
      min-inline-size: var(--component-playground__theme---min-inline-size, 8rem);
    }
  }

  .component-preview__loading {
    margin: 0;
    font-size: var(--origam-font__size---md, 0.875rem);
    color: var(--origam-color__text---tertiary);
  }

  /* ── PREVIEW FALLBACK ─────────────────────────────────────── */
  .component-preview {
    &__fallback {
      margin: 0;
      font-size: var(--origam-font__size---md, 0.875rem);
      font-style: italic;
      color: var(--origam-color__text---tertiary);
    }
  }

  /* ── EXAMPLES ─────────────────────────────────────────────── */
  .component-examples {
    &__list {
      display: flex;
      flex-direction: column;
      gap: var(--origam-space---8, 2rem);
    }

    &__item-title {
      display: block;
      font-size: var(--origam-font__size---md, 0.875rem);
      font-weight: 700;
      color: var(--origam-color__text---ink);
      margin: 0 0 var(--origam-space---3, 0.75rem);
      display: flex;
      align-items: center;
      gap: var(--origam-space---2, 0.5rem);

      &::before {
        content: '';
        display: inline-block;
        inline-size: 3px;
        block-size: 14px;
        border-radius: 2px;
        background: var(--origam-color__action--primary---bg);
        flex-shrink: 0;
      }
    }

    &__code {
      inline-size: 100%;
    }
  }

  /* ── FAMILY ───────────────────────────────────────────────── */
  .component-family {
    &__grid {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    &__item {
      list-style: none;
      display: flex;
      flex-direction: column;
    }

    &__link {
      display: flex;
      flex-direction: column;
      block-size: 100%;
      text-decoration: none;
      color: inherit;
      border-radius: var(--origam-radius---lg, 12px);

      &:hover {
        .component-family__card {
          transform: translateY(-2px);
          box-shadow: var(--origam-shadow---card-elevated);
        }
      }

      &:focus-visible {
        outline: 2px solid var(--origam-color__action--primary---bg);
        outline-offset: 2px;
      }
    }

    &__card {
      block-size: 100%;
      transition: transform 0.15s ease, box-shadow 0.15s ease;
      display: flex;
      flex-direction: column;

      &-inner {
        padding: var(--origam-space---4, 1rem) var(--origam-space---5, 1.25rem);
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---2, 0.5rem);
        block-size: 100%;
      }

      &-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--origam-space---2, 0.5rem);
      }

      &-name {
        display: block;
        font-size: var(--origam-font__size---md, 0.875rem);
        font-weight: 700;
        font-family: var(--origam-font__family---mono, monospace);
        color: var(--origam-color__action--primary---fgSubtle);
        margin: 0;
      }

      &-arrow {
        flex-shrink: 0;
        color: var(--origam-color__text---tertiary);
      }

      &-desc {
        margin: 0;
        font-size: var(--origam-font__size---sm, 0.75rem);
        line-height: 1.5;
        color: var(--origam-color__text---secondary);
        flex: 1;
      }
    }
  }

  /* ── RELATED ──────────────────────────────────────────────── */
  .component-related {
    &__grid {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    &__item {
      list-style: none;
      display: flex;
      flex-direction: column;
    }

    &__link {
      display: flex;
      flex-direction: column;
      block-size: 100%;
      text-decoration: none;
      color: inherit;
      border-radius: var(--origam-radius---lg, 12px);

      &:hover {
        .component-related__card {
          transform: translateY(-2px);
          box-shadow: var(--origam-shadow---card-elevated);
        }
      }

      &:focus-visible {
        outline: 2px solid var(--origam-color__action--primary---bg);
        outline-offset: 2px;
      }
    }

    &__card {
      block-size: 100%;
      transition: transform 0.15s ease, box-shadow 0.15s ease;
      display: flex;
      flex-direction: column;

      &-inner {
        padding: var(--origam-space---4, 1rem) var(--origam-space---5, 1.25rem);
        display: flex;
        flex-direction: column;
        gap: var(--origam-space---2, 0.5rem);
        block-size: 100%;
      }

      &-head {
        margin-block-end: var(--origam-space---1, 0.25rem);
      }

      &-name {
        display: block;
        font-size: var(--origam-font__size---md, 0.875rem);
        font-weight: 700;
        font-family: var(--origam-font__family---mono, monospace);
        color: var(--origam-color__text---primary);
        margin: 0;
      }

      &-desc {
        margin: 0;
        font-size: var(--origam-font__size---sm, 0.75rem);
        line-height: 1.5;
        color: var(--origam-color__text---secondary);
        flex: 1;
      }
    }

    &__kind-chip {
      align-self: flex-start;
    }
  }

  /* ── NO DOC ───────────────────────────────────────────────── */
  .component-no-doc {
    &__card {
      max-inline-size: 48rem;
    }

    &__inner {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--origam-space---4, 1rem);
      padding: var(--origam-space---6, 1.5rem);
    }

    &__icon {
      font-size: 2rem;
      color: var(--origam-color__action--primary---bg);
    }

    &__title {
      display: block;
      font-size: var(--origam-font__size---xl, 1.125rem);
      font-weight: var(--origam-font__weight---bold, 700);
      color: var(--origam-color__text---primary);
      margin: 0;
    }

    &__desc {
      margin: 0;
      font-size: var(--origam-font__size---md, 0.875rem);
      line-height: 1.65;
      color: var(--origam-color__text---secondary);
    }
  }
</style>

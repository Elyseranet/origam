<template>
  <article
    class="admin-site-texts"
    data-cy="admin-site-texts"
  >
    <header>
      <origam-title tag="h1">
        {{ title }}
      </origam-title>

      <p>{{ t('admin.site_text.subtitle', 'A saved text replaces the one from the language file, for that language only.') }}</p>
    </header>

    <search>
      <origam-text-field
        v-model="query"
        :label="t('admin.site_text.filter', 'Filter by key or text')"
        variant="outlined"
        density="compact"
        clearable
        data-cy="site-text-filter"
      />

      <p role="status">
        {{ countLabel }}
      </p>
    </search>

    <p
      v-if="error"
      role="alert"
    >
      {{ t('admin.site_text.error_load', 'The texts could not be loaded. Check the database and your session.') }}
    </p>

    <section
      v-for="item in items"
      v-show="visibleKeys.has(item.key)"
      :key="item.key"
      :aria-label="item.key"
    >
      <origam-lazy
        min-height="180"
        :options="SITE_TEXT_LAZY_OPTIONS"
      >
        <div class="admin-site-texts__fields">
          <admin-site-text-field
            v-for="code in I18N_LOCALE_CODES"
            :key="code"
            :text-key="item.key"
            :locale="code"
            :text="item.locales[code]"
            :save="save"
          />
        </div>
      </origam-lazy>
    </section>
  </article>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useSiteTextAdmin } from '~/composables/useSiteTextAdmin'
import { useT } from '~/composables/useT'
import { I18N_LOCALE_CODES } from '~/consts/i18n-codes.const'
import { SITE_TEXT_LAZY_OPTIONS, SITE_TEXT_PAGES } from '~/consts/site-text.const'
import { siteTextMatches } from '~/utils/site-text.util'

definePageMeta({
    layout: 'admin',
    middleware: 'admin',
    validate: route => Object.hasOwn(SITE_TEXT_PAGES, String(route.params.page))
})

const { t } = useT()

const page = String(useRoute().params.page)
const { labelKey, labelFallback } = SITE_TEXT_PAGES[page]!
const title = computed(() => t('admin.site_text.title', 'Texts: {page}', { page: t(labelKey, labelFallback) }))

useSeoMeta({ title: () => `${ title.value } · Admin`, robots: 'noindex,nofollow' })

const { list, save } = useSiteTextAdmin(page)
const { data: items, error } = list

// Les champs filtrés restent montés (`v-show`) : une saisie non enregistrée n'est pas perdue.
const query = ref<string | null>('')
const visibleKeys = computed(() => new Set((items.value ?? []).filter(item => siteTextMatches(item, query.value ?? '')).map(item => item.key)))
const countLabel = computed(() => t('admin.site_text.count', '{shown} of {total} texts', { shown: visibleKeys.value.size, total: items.value?.length ?? 0 }))
</script>

<style scoped lang="scss">
.admin-site-texts {
    display: flex;
    flex-direction: column;
    gap: var(--origam-space---6, 1.5rem);

    &__fields {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
        gap: var(--origam-space---4, 1rem);
    }
}
</style>

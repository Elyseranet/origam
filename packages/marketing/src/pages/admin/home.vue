<template>
  <article
    class="admin-home-text"
    data-cy="admin-home-text"
  >
    <header>
      <origam-title tag="h1">
        {{ t('admin.site_text.title', 'Home page texts') }}
      </origam-title>

      <p>{{ t('admin.site_text.subtitle', 'A saved text replaces the one from the language file, for that language only.') }}</p>
    </header>

    <p
      v-if="error"
      role="alert"
    >
      {{ t('admin.site_text.error_load', 'The texts could not be loaded. Check the database and your session.') }}
    </p>

    <section
      v-for="item in items"
      :key="item.key"
      class="admin-home-text__item"
      :aria-label="item.key"
    >
      <admin-site-text-field
        v-for="code in I18N_LOCALE_CODES"
        :key="code"
        :text-key="item.key"
        :locale="code"
        :text="item.locales[code]"
        :save="save"
      />
    </section>
  </article>
</template>

<script setup lang="ts">
import { useSiteTextAdmin } from '~/composables/useSiteTextAdmin'
import { useT } from '~/composables/useT'
import { I18N_LOCALE_CODES } from '~/consts/i18n-codes.const'

definePageMeta({ layout: 'admin', middleware: 'admin' })

useSeoMeta({ title: 'Home texts · Admin', robots: 'noindex,nofollow' })

const { t } = useT()
const { list, save } = useSiteTextAdmin('home')
const { data: items, error } = list
</script>

<style scoped lang="scss">
.admin-home-text {
    display: flex;
    flex-direction: column;
    gap: var(--origam-space---6, 1.5rem);

    &__item {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
        gap: var(--origam-space---4, 1rem);
    }
}
</style>

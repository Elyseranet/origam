<template>
  <form
    class="admin-site-text-field"
    :data-cy="`site-text-${ textKey }-${ locale }`"
    @submit.prevent="submit(draft)"
  >
    <origam-textarea-field
      v-model="draft"
      :label="`${ textKey } (${ locale.toUpperCase() })`"
      :rows="3"
      variant="outlined"
      density="compact"
      :error-messages="error"
      :lang="locale"
    />

    <div class="admin-site-text-field__actions">
      <origam-btn
        type="submit"
        color="primary"
        size="small"
        :disabled="pending || draft === current"
        :aria-label="t('admin.site_text.save_label', 'Save {field}', { field: `${ textKey } (${ locale.toUpperCase() })` })"
        data-cy="site-text-save"
      >
        {{ t('admin.site_text.save', 'Save') }}
      </origam-btn>

      <origam-btn
        v-if="overridden !== null"
        variant="text"
        size="small"
        :disabled="pending"
        :aria-label="t('admin.site_text.reset_label', 'Reset {field} to the original text', { field: `${ textKey } (${ locale.toUpperCase() })` })"
        data-cy="site-text-reset"
        @click="submit(null)"
      >
        {{ t('admin.site_text.reset', 'Reset') }}
      </origam-btn>

      <span
        class="admin-site-text-field__status"
        role="status"
      >{{ status }}</span>
    </div>
  </form>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useT } from '~/composables/useT'
import { SITE_TEXT_ERROR_MESSAGES } from '~/consts/site-text-admin.const'
import type { IAdminSiteTextFieldProps } from '~/interfaces/admin-site-text-field.interface'

const props = defineProps<IAdminSiteTextFieldProps>()

defineEmits([])

defineSlots<Record<string, never>>()

const { t } = useT()

const overridden = ref(props.text.value)
const current = computed(() => overridden.value ?? props.text.original)
const draft = ref(current.value)
const error = ref('')
const status = ref('')
const pending = ref(false)

const submit = async (value: string | null) => {
    pending.value = true
    error.value = ''
    status.value = ''

    const result = await props.save({ locale: props.locale, key: props.textKey, value })

    pending.value = false
    if (!result.ok) {
        error.value = t(...SITE_TEXT_ERROR_MESSAGES[result.error])

        return
    }

    overridden.value = result.value
    draft.value = current.value
    status.value = result.value === null
        ? t('admin.site_text.restored', 'Original text restored')
        : t('admin.site_text.saved', 'Saved')
}

defineExpose({})
</script>

<style scoped lang="scss">
.admin-site-text-field {
    display: flex;
    flex-direction: column;
    gap: var(--origam-space---2, 0.5rem);
    min-inline-size: 0;

    &__actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--origam-space---2, 0.5rem);
    }

    &__status {
        font-size: var(--origam-font__size---sm, 0.8125rem);
        color: var(--origam-color__text---secondary);
    }
}
</style>

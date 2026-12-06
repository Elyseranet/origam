<template>
  <div
    class="tb-scene"
    role="group"
    :aria-label="t('theming.scene.label', 'Theme preview scene')"
  >
    <origam-card
      class="tb-scene__card"
      :title="t('theming.scene.card_title', 'Booking')"
      :subtitle="t('theming.scene.card_text', 'Pick a slot, then confirm.')"
    >
      <template #default>
        <origam-text-field
          :label="t('theming.scene.field', 'Full name')"
          variant="outlined"
          hide-details
        />
        <div class="tb-scene__actions">
          <origam-btn
            bg-color="primary"
            variant="flat"
          >
            {{ t('theming.scene.confirm', 'Confirm') }}
          </origam-btn>
          <origam-btn variant="outlined">
            {{ t('theming.scene.cancel', 'Cancel') }}
          </origam-btn>
        </div>
      </template>
    </origam-card>

    <origam-alert
      status="info"
      :text="t('theming.scene.alert', 'Your slot is held for 10 minutes.')"
    />
  </div>
</template>

<script setup lang="ts">
  import { useT } from '~/composables/useT'

  const { t } = useT()
</script>

<style scoped lang="scss">
  .tb-scene {
    display: grid;
    gap: var(--origam-space---4);
    inline-size: 100%;
    max-inline-size: 22rem;
    margin-inline: auto;

    &__actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--origam-space---2);
      margin-block-start: var(--origam-space---3);
    }
  }
</style>

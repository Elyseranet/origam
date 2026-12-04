<template>
    <template v-if="variant === 'design'">
        <template v-for="state in [states['design']]" :key="state">
<origam-alert
          :status="state.status"
          :padding="state.padding"
          :margin="state.margin"
          :status-icon-position="state.statusIconPosition"
          :color="state.color"
          :bg-color="state.bgColor"
          :tonal="state.tonal"
          :density="state.density"
          :rounded="state.rounded"
          :elevation="state.elevation"
          :border="state.border"
          :border-color="state.borderColor"
          :border-style="state.borderStyle"
          :prepend-icon="state.prependIcon || undefined"
          :append-icon="state.appendIcon || undefined"
          :width="state.width"
          :height="state.height"
          :title="state.title"
          :text="state.text"
          :font-size="state.fontSize"
          :font-weight="state.fontWeight"
          :letter-spacing="state.letterSpacing"
          :line-height="state.lineHeight"
        />
        </template>
    </template>
    <template v-if="variant === 'state'">
        <template v-for="state in [states['state']]" :key="state">
<origam-alert :bg-color="state.bgColor" :hover="state.hover" text="Hover over this alert."/>
        </template>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<origam-alert
          :text="state.text"
          :title="state.title || undefined"
          :model-value="state.modelValue"
          :closable="state.closable"
          :close-icon="state.closeIcon || undefined"
          :tag="state.tag"
          @click:close="state.modelValue = false"
          @update:model-value="state.modelValue = $event"
        />
        </template>
    </template>
    <template v-if="variant === 'events-click-close'">
<origam-alert
        closable
        text="Click the close button to fire click:close."
        @click:close="logEvent('click:close', {$event})"
      />
    </template>
    <template v-if="variant === 'events-update-hover'">
        <template v-for="state in [states['events-update-hover']]" :key="state">
<origam-alert
          v-model:hover="state.hover"
          text="Hover over this alert to fire update:hover."
          @update:hover="logEvent('update:hover', $event)"
        />
        </template>
    </template>
    <template v-if="variant === 'events-update-modelvalue'">
        <template v-for="state in [states['events-update-modelvalue']]" :key="state">
<origam-alert
          v-model:model-value="state.modelValue"
          v-bind="state"
          @update:model-value="logEvent('update:modelValue', {$event})"
        />
        </template>
    </template>
    <template v-if="variant === 'slots-default'">
<origam-alert>
        <span>Custom default slot content</span>
      </origam-alert>
    </template>
    <template v-if="variant === 'slots-title'">
<origam-alert text="Body text.">
        <template #title>
          <strong>Custom title via slot</strong>
        </template>
      </origam-alert>
    </template>
    <template v-if="variant === 'slots-text'">
<origam-alert>
        <template #text>
          <em>Custom text slot content</em>
        </template>
      </origam-alert>
    </template>
    <template v-if="variant === 'slots-prepend'">
<origam-alert text="Custom prepend slot.">
        <template #prepend>
          <origam-icon :icon="shieldIcon"/>
        </template>
      </origam-alert>
    </template>
    <template v-if="variant === 'slots-append'">
<origam-alert text="Alert with append slot.">
        <template #append>
          <origam-icon :icon="heartIcon"/>
        </template>
      </origam-alert>
    </template>
    <template v-if="variant === 'slots-close'">
<origam-alert closable text="Alert with custom close slot.">
        <template #close>
          <origam-icon :icon="closeCircleIcon"/>
        </template>
      </origam-alert>
    </template>
    <template v-if="variant === 'slots-wrapper'">
<origam-alert>
        <template #wrapper>
          <div style="padding: 16px; border: 2px dashed var(--origam-color__border---subtle);">
            <span>Custom wrapper slot content</span>
          </div>
        </template>
      </origam-alert>
    </template>
    <template v-if="variant === 'prop-tonal-matrix'">
<div style="display: flex; flex-direction: column; gap: 8px;" data-cy="alert-tonal-matrix">
        <origam-alert status="success" tonal border="thin" text="success" data-cy="alert-tonal-success"/>
        <origam-alert status="warning" tonal border="thin" text="warning" data-cy="alert-tonal-warning"/>
        <origam-alert status="error" tonal border="thin" text="error" data-cy="alert-tonal-danger"/>
        <origam-alert status="info" tonal border="thin" text="info" data-cy="alert-tonal-info"/>
        <origam-alert bg-color="primary" tonal border="thin" text="primary" data-cy="alert-tonal-primary"/>
        <origam-alert bg-color="secondary" tonal text="secondary (no bgSubtle rung)" data-cy="alert-tonal-secondary"/>
        <origam-alert status="success" border="thin" text="success, not tonal" data-cy="alert-plain-success"/>
      </div>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<origam-alert
v-bind="state" @click:close="logEvent('click:close', $event)"
                      @update:hover="logEvent('update:hover', $event)"/>
        </template>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'
    import { MDI_ICONS } from 'origam/enums'
    import type { IAlertProps, IBgColorProps, IHoverProps } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamAlert.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'state' | 'functional' | 'events-click-close' | 'events-update-hover' | 'events-update-modelvalue' | 'slots-default' | 'slots-title' | 'slots-text' | 'slots-prepend' | 'slots-append' | 'slots-close' | 'slots-wrapper' | 'prop-tonal-matrix' | 'default' }>()
    defineSlots<Record<string, never>>()
      const shieldIcon = MDI_ICONS.SHIELD_CHECK
      const heartIcon = MDI_ICONS.HEART
      const closeCircleIcon = MDI_ICONS.CLOSE_CIRCLE

    const logEvent = (..._args: unknown[]) => undefined
    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "design": (() => useStoryInitState<Partial<IAlertProps>>({
					text: 'Alert message.',
					title: 'Alert title',
					status: undefined,
					color: undefined,
					bgColor: undefined,
					fontSize: undefined,
					fontWeight: undefined,
					letterSpacing: undefined,
					lineHeight: undefined
				}))(),
    "state": (() => useStoryInitState<IHoverProps & IBgColorProps>({ bgColor: 'info' }))(),
    "functional": (() => useStoryInitState<Partial<IAlertProps>>({ text: 'Alert message.', title: '', modelValue: true, closable: false }))(),
    "events-update-hover": (() => useStoryInitState<IHoverProps>({ hover: false }))(),
    "events-update-modelvalue": (() => useStoryInitState<IAlertProps>({ text: 'Dismiss this alert to fire update:modelValue.', closable: true, modelValue: true }))(),
    "default": (() => useStoryInitState<IAlertProps>({ text: 'Alert message.', status: undefined }))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

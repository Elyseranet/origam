<template>
    <div class="story-shell">
        <origam-inline-edit
                v-if="scene === 'default'"
                v-bind="inlineAttrs"
                v-model="state.modelValue"
                :rules="rules"
                :validate="validate"
                @edit="logEvent('edit', $event)"
                @confirm="logEvent('confirm', $event)"
                @cancel="logEvent('cancel', $event)"
                @validate-error="logEvent('validate-error', $event)"
                @update:model-value="logEvent('update:modelValue', $event)"
        />

        <origam-inline-edit
                v-else-if="scene === 'functional'"
                v-bind="inlineAttrs"
                v-model="state.modelValue"
        />

        <origam-inline-edit
                v-else-if="scene === 'eventsConfirm'"
                v-model="eventConfirmValue"
                placeholder="Edit and confirm"
                data-cy="inline-edit-event-confirm"
                @confirm="logEvent('confirm', $event)"
        />

        <origam-inline-edit
                v-else-if="scene === 'eventsCancel'"
                v-model="eventCancelValue"
                placeholder="Edit then press Escape"
                data-cy="inline-edit-event-cancel"
                @cancel="logEvent('cancel', $event)"
        />

        <origam-inline-edit
                v-else-if="scene === 'eventsValidateError'"
                v-model="eventValidateErrorValue"
                :validate="validateMinLength"
                placeholder="Min 3 chars"
                data-cy="inline-edit-event-validate-error"
                @validate-error="logEvent('validate-error', $event)"
        />

        <origam-inline-edit
                v-else-if="scene === 'slotsDisplay'"
                v-model="slotDisplayValue"
                placeholder="Untitled"
                data-cy="inline-edit-slot-display"
        >
            <template #display="{ value, edit, isEmpty, placeholder }">
                <h2
                        data-cy="inline-edit-slot-display-trigger"
                        @click="edit"
                >{{ isEmpty ? placeholder : value }}</h2>
            </template>
        </origam-inline-edit>

        <origam-inline-edit
                v-else-if="scene === 'slotsActions'"
                v-model="slotActionsValue"
                :show-actions="true"
                :confirm-on-blur="false"
                placeholder="Click to edit"
                data-cy="inline-edit-slot-actions"
        >
            <template #actions="{ confirm, cancel, isPending }">
                <div class="story-actions">
                    <button
                            type="button"
                            :disabled="isPending"
                            data-cy="inline-edit-slot-actions-confirm"
                            @mousedown.prevent
                            @click="confirm()"
                    >&#10003;</button>
                    <button
                            type="button"
                            data-cy="inline-edit-slot-actions-cancel"
                            @mousedown.prevent
                            @click="cancel()"
                    >&#10005;</button>
                </div>
            </template>
        </origam-inline-edit>

        <output
                v-if="scene === 'default' || scene === 'functional'"
                class="story-state"
        >{{ state.modelValue }}</output>
    </div>
    <ol data-cy="fixture-events"><li v-for="(event, index) in events" :key="index" :data-payload="event.payload">{{ event.name }}</li></ol>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — the `OrigamInlineEdit` Variants (#1727, lot 4)
     *
     * @description
     * `scene` picks the Histoire Variant the spec used: `default` (the playground,
     * with the `rules` / `validate` function props the story swapped in through
     * three checkboxes — here `useRules`, `useValidate`, `useAsyncValidate`),
     * `functional`, the three `Events - …` ones and the `#display` / `#actions`
     * slots. Every other attribute (`showActions`, `multiline`, `disabled`…) falls
     * through to the component: `setProps` plays the part of an `Hst*` control.
     * The v-model lives HERE, and `<output class="story-state">` shows the
     * committed value, as in the story.
     ********************************************************/
    import { computed, onBeforeUpdate, reactive, ref, useAttrs } from 'vue'

    defineOptions({ inheritAttrs: false })

    defineSlots<Record<string, never>>()

    const props = defineProps<{
        scene: 'default' | 'functional' | 'eventsConfirm' | 'eventsCancel' | 'eventsValidateError' | 'slotsDisplay' | 'slotsActions'
        useRules?: boolean
        useValidate?: boolean
        useAsyncValidate?: boolean
    }>()

    const attrs = useAttrs()

    const INIT = { modelValue: 'Initial title', placeholder: 'Click to edit' }
    const state = reactive<Record<string, any>>({ ...INIT, ...(props.scene === 'functional' ? { modelValue: 'Editable value' } : {}) })

    // `attrs` is not reactive: the props the spec swaps after mount (`setProps`) are read per render.
    const inlineAttrs = computed(() => {
        const { modelValue: _initial, ...rest } = attrs
        return { placeholder: INIT.placeholder, ...rest }
    })
    let seen: unknown = attrs.modelValue
    state.modelValue = attrs.modelValue ?? state.modelValue
    onBeforeUpdate(() => {
        if (attrs.modelValue !== seen) {
            state.modelValue = attrs.modelValue
            seen = attrs.modelValue
        }
    })

    const validateMinLength = (v: string): true | string => v.length >= 3 || 'Min 3 chars'

    const validateAsync = async (v: string): Promise<true | string> => {
        await new Promise((resolve) => setTimeout(resolve, 150))
        return v.length >= 3 || 'Min 3 chars (async)'
    }

    const RULES: Array<(v: string) => true | string> = [
        (v) => v.trim().length > 0 || 'Value cannot be empty',
        (v) => v.length >= 5 || 'Min 5 characters required'
    ]

    const rules = computed(() => props.useRules ? RULES : undefined)
    const validate = computed(() => props.useAsyncValidate ? validateAsync : props.useValidate ? validateMinLength : undefined)

    const eventConfirmValue = ref('Edit and confirm')
    const eventCancelValue = ref('Edit then press Escape')
    const eventValidateErrorValue = ref('Hello')
    const slotDisplayValue = ref('A great article')
    const slotActionsValue = ref('My item')

    /** Histoire's Events panel: an in-fixture log, read by the spec at `[data-cy="fixture-events"]`. */
    const events = ref<{ name: string, payload: string }[]>([])
    const logEvent = (name: string, payload?: unknown) => {
        events.value.unshift({ name, payload: payload === undefined ? '' : JSON.stringify(payload) ?? '' })
    }

    defineExpose({})
</script>

<style scoped>
	.story-shell {
		display: flex;
		flex-direction: column;
		gap: 16px;
		padding: 16px;
		max-width: 540px;
	}

	.story-state {
		display: inline-flex;
		padding: 4px 8px;
	}

	.story-actions {
		display: inline-flex;
		gap: 4px;
	}
</style>

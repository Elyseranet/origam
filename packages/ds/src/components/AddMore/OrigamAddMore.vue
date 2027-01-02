<template>
	<div
			:id="id"
			ref="rootRef"
			:class="addMoreClasses"
			:style="addMoreStyles"
	>
		<fieldset
				v-for="(item, index) in items"
				:key="keys[index]"
				class="origam-add-more__item"
				tabindex="-1"
				:aria-label="itemName(index)"
				:disabled="isDisabled"
		>
			<slot
					name="default"
					v-bind="{ index, item, remove: () => handleRemove(index), update: (value: unknown) => handleUpdate(index, value), disabled: isDisabled, readonly: isReadonly }"
			/>
			<slot
					name="item-actions"
					v-bind="{ index, remove: () => handleRemove(index), canRemove }"
			>
				<origam-btn
						class="origam-add-more__remove"
						variant="text"
						data-cy="add-more-remove"
						:text="removeText"
						:aria-label="removeName(index)"
						:disabled="!canRemove"
						@click="handleRemove(index)"
				/>
			</slot>
		</fieldset>

		<div class="origam-add-more__actions">
			<slot
					name="actions"
					v-bind="{ add: handleAdd, canAdd }"
			>
				<origam-btn
						class="origam-add-more__add"
						data-cy="add-more-add"
						:text="addText"
						:disabled="!canAdd"
						@click="handleAdd"
				/>
			</slot>
		</div>

		<div
				class="origam-add-more__status"
				role="status"
		>
			{{ status }}
		</div>
	</div>
</template>

<script
		lang="ts"
		setup
>
	import { computed, inject, nextTick, onMounted, ref, watch } from 'vue'
	import type { StyleValue } from 'vue'

	import OrigamBtn from '../Btn/OrigamBtn.vue'

	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import { ORIGAM_FORM_KEY } from '../../consts/Commons/form.const'

	import type { IAddMoreEmits, IAddMoreProps, IAddMoreSlots } from '../../interfaces/AddMore/add-more.interface'

	import { focusableChildren } from '../../utils/Commons/commons.util'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Repeater: one `<fieldset>` per entry of the model, plus add / remove.
	 ********************************************************/
	const props = withDefaults(defineProps<IAddMoreProps>(), {
		min: 0
	})

	defineEmits<IAddMoreEmits>()

	defineSlots<IAddMoreSlots>()

	const { filterProps } = useProps<IAddMoreProps>(props)
	const { t } = useLocale()

	/*********************************************************
	 * Value & state
	 ********************************************************/
	const model = useVModel(props, 'modelValue', () => [])
	const items = computed(() => model.value ?? [])
	const form = inject(ORIGAM_FORM_KEY, null)
	const isDisabled = computed(() => !!(props.disabled || form?.isDisabled.value))
	const isReadonly = computed(() => !!(props.readonly || form?.isReadonly.value))
	const isLocked = computed(() => isDisabled.value || isReadonly.value)
	const canAdd = computed(() => !isLocked.value && (props.max === undefined || items.value.length < props.max))
	const canRemove = computed(() => !isLocked.value && items.value.length > props.min)

	/*********************************************************
	 * Keys
	 *
	 * @description
	 * Items may be primitives or replaced on each keystroke, so identity cannot key
	 * them: one key per position, spliced with the entry it belongs to.
	 *
	 * @description
	 * shortcut: an entry removed by the PARENT from the middle shifts the keys; add a key
	 * prop if that is needed.
	 ********************************************************/
	let nextKey = 0
	const keys = ref<Array<number>>(items.value.map(() => nextKey++))

	watch(() => items.value.length, (length) => {
		while (keys.value.length < length) keys.value.push(nextKey++)
		keys.value.length = length
	})

	/*********************************************************
	 * Lower bound
	 *
	 * @description
	 * Filled on mount, not in setup: the theme's `min` is resolved by then and the SSR
	 * markup stays identical.
	 ********************************************************/
	const createItem = () => props.itemFactory ? props.itemFactory() : {}

	const fillToMin = () => {
		const missing = props.min - items.value.length
		if (missing > 0 && !isLocked.value) model.value = [...items.value, ...Array.from({ length: missing }, createItem)]
	}

	onMounted(fillToMin)
	watch(() => [props.min, items.value.length], fillToMin, { flush: 'post' })

	/*********************************************************
	 * Labels & announcement
	 *
	 * @description
	 * The remove button's name starts with its visible text (WCAG 2.5.3).
	 ********************************************************/
	const status = ref('')
	const addText = computed(() => props.addLabel ?? t('origam.add_more.add'))
	const removeText = computed(() => props.removeLabel ?? t('origam.add_more.remove'))
	const itemName = (index: number) => props.itemLabel
		? t('origam.add_more.numbered_item', props.itemLabel, index + 1)
		: t('origam.add_more.item', index + 1)
	const removeName = (index: number) => t('origam.add_more.remove_item', removeText.value, itemName(index))

	/*********************************************************
	 * Focus
	 ********************************************************/
	const rootRef = ref<HTMLElement>()

	const focusAt = async (index: number) => {
		await nextTick()
		const groups = rootRef.value?.querySelectorAll<HTMLElement>(':scope > .origam-add-more__item')
		const group = groups?.[Math.min(index, groups.length - 1)]
		if (group) return (focusableChildren(group)[0] as HTMLElement ?? group).focus()
		rootRef.value?.querySelector<HTMLElement>(':scope > .origam-add-more__actions button')?.focus()
	}

	/*********************************************************
	 * Events
	 ********************************************************/
	const handleAdd = () => {
		if (!canAdd.value) return
		const index = items.value.length
		keys.value.push(nextKey++)
		model.value = [...items.value, createItem()]
		status.value = t('origam.add_more.added', itemName(index))
		focusAt(index)
	}

	const handleRemove = (index: number) => {
		if (!canRemove.value) return
		status.value = t('origam.add_more.removed', itemName(index))
		keys.value.splice(index, 1)
		model.value = items.value.filter((_, i) => i !== index)
		focusAt(index)
	}

	const handleUpdate = (index: number, value: unknown) => {
		model.value = items.value.map((item, i) => i === index ? value : item)
	}

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const addMoreClasses = computed(() => {
		return [
			'origam-add-more',
			{
				'origam-add-more--disabled': isDisabled.value,
				'origam-add-more--readonly': isReadonly.value
			},
			props.class
		]
	})

	const addMoreStyles = computed(() => props.style as StyleValue)

	/*********************************************************
	 * Expose
	 ********************************************************/
	defineExpose({
		filterProps,
		add: handleAdd,
		remove: handleRemove
	})
</script>

<style
		lang="scss"
		scoped
>
	@use '../../assets/scss/helpers' as ds;

	.origam-add-more {
		@at-root :global(#{&}) {
			display: flex;
			flex-direction: column;
			gap: var(--origam-add-more---gap);
		}

		&__item {
			@at-root :global(#{&}) {
				display: flex;
				flex-direction: column;
				gap: var(--origam-add-more__item---gap);
				min-inline-size: 0;
				margin: 0;
				padding: 0;
				border: 0;
			}
		}

		&__remove {
			@at-root :global(#{&}) {
				align-self: flex-end;
			}
		}

		&__actions {
			@at-root :global(#{&}) {
				display: flex;
			}
		}

		&__status {
			@at-root :global(#{&}) {
				@include ds.ds-visually-hidden;
			}
		}
	}
</style>

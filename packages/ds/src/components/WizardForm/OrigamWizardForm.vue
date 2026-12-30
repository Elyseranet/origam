<template>
	<div
			:id="id"
			:class="wizardClasses"
			:style="wizardStyles"
	>
		<origam-stepper
				:items="items"
				:model-value="activeStep"
				:clickable="clickable"
				:orientation="orientation"
				:show-connectors="showConnectors"
				:color="color"
				:size="size"
				:density="density"
				@update:model-value="handleStepClick"
		/>

		<div class="origam-wizard-form__body">
			<section
					v-for="(item, index) in items"
					v-show="index === activeStep"
					:key="index"
					:ref="(el) => setPanel(el, index)"
					class="origam-wizard-form__step"
					tabindex="-1"
					:aria-label="t('origam.stepper.step_aria_label', index + 1, item.title)"
					:data-cy="`wizard-step-${index}`"
			>
				<origam-form
						:ref="(el) => setForm(el, index)"
						:disabled="disabled"
						:readonly="readonly"
						:validate-on="validateOn"
						:fast-fail="fastFail"
						@submit="handleSubmit(index, $event)"
				>
					<template #default>
						<slot
								:name="`step-${index}`"
								:index="index"
								:values="values"
								:update="update"
						/>
					</template>

					<template #actions>
						<origam-btn
								v-if="index > 0"
								data-cy="wizard-prev"
								variant="text"
								:disabled="busy"
								:text="t('origam.stepper.prev')"
								@click="handlePrev"
						/>
						<origam-btn
								type="submit"
								data-cy="wizard-next"
								:color="color"
								:loading="busy"
								:disabled="isLast && isSubmitted"
								:text="isLast ? t('origam.wizard_form.finish') : t('origam.stepper.next')"
						/>
					</template>
				</origam-form>
			</section>
		</div>
	</div>
</template>

<script
		lang="ts"
		setup
>
	import { ComponentPublicInstance, computed, nextTick, shallowRef, StyleValue, watch } from 'vue'

	import OrigamBtn from '../Btn/OrigamBtn.vue'
	import OrigamForm from '../Form/OrigamForm.vue'
	import OrigamStepper from '../Stepper/OrigamStepper.vue'

	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import type { ISubmitEventPromise } from '../../interfaces/Form/form.interface'
	import type { IWizardFormEmits, IWizardFormProps, IWizardFormSlots } from '../../interfaces/WizardForm/wizard-form.interface'
	import type { TOrigamForm } from '../../types/Form/form.type'
	import type { TWizardFormValues } from '../../types/WizardForm/wizard-form.type'

	/*********************************************************
	 * Global
	 ********************************************************/
	const props = withDefaults(defineProps<IWizardFormProps>(), {
		items: () => [],
		orientation: 'horizontal',
		clickable: false,
		showConnectors: true
	})

	const emits = defineEmits<IWizardFormEmits>()

	defineSlots<IWizardFormSlots>()

	const { filterProps } = useProps<IWizardFormProps>(props)
	const { t } = useLocale()

	/*********************************************************
	 * State
	 *
	 * @description
	 * Every step stays mounted (`v-show`): typed values survive going back,
	 * and any step can be re-validated before a forward jump or the final submit.
	 ********************************************************/
	const model = useVModel(props, 'modelValue', () => ({}))
	const stepModel = useVModel(props, 'step', 0)

	const values = computed<TWizardFormValues>(() => model.value ?? {})
	const update = (patch: TWizardFormValues) => {
		model.value = { ...values.value, ...patch }
	}

	const lastStep = computed(() => Math.max(props.items.length - 1, 0))
	const activeStep = computed(() => Math.min(Math.max(stepModel.value ?? 0, 0), lastStep.value))
	const isLast = computed(() => activeStep.value === lastStep.value)

	const isPending = shallowRef(false)
	const busy = computed(() => isPending.value || !!props.loading)

	/*********************************************************
	 * Double submission
	 *
	 * @description
	 * Once `submit` has fired, it cannot fire again for the same data: the
	 * lock is released when the values or the step change, or when `loading`
	 * falls back to false (the parent's request has ended).
	 ********************************************************/
	const isSubmitted = shallowRef(false)

	watch([values, activeStep], () => isSubmitted.value = false)
	watch(() => props.loading, (loading) => {
		if (!loading) isSubmitted.value = false
	})

	/*********************************************************
	 * Validation & Focus
	 *
	 * @description
	 * The panel is focused after a `nextTick`: `v-show` applies after post-flush
	 * watchers and a hidden element refuses focus. It does not steal the focus
	 * `focusError` may already have put on a field.
	 ********************************************************/
	const panels: Array<HTMLElement> = []
	const forms: Array<TOrigamForm> = []

	const setPanel = (el: Element | ComponentPublicInstance | null, index: number) => {
		if (el) panels[index] = el as HTMLElement
	}
	const setForm = (el: Element | ComponentPublicInstance | null, index: number) => {
		if (el) forms[index] = el as TOrigamForm
	}

	const firstInvalidStep = async (end: number) => {
		for (let index = 0; index < end; index++) {
			const { valid } = await forms[index].validate()

			if (!valid) return index
		}

		return undefined
	}

	const focusError = async (index: number) => {
		await nextTick()

		panels[index]?.querySelector<HTMLElement>(
				'.origam-input--error :is(input:not([type="hidden"]), textarea, select, [tabindex]:not([tabindex="-1"]))'
		)?.focus()
	}

	watch(activeStep, async (index) => {
		await nextTick()
		const panel = panels[index]

		if (!panel?.contains(document.activeElement)) panel?.focus()
	})

	/*********************************************************
	 * Event handlers
	 *
	 * @description
	 * `handleSubmit` calls `preventDefault` before any `await`: otherwise
	 * `OrigamForm` submits the native form, which reloads the page.
	 ********************************************************/
	const goTo = async (target: number) => {
		if (busy.value || target === activeStep.value) return

		if (target < activeStep.value) {
			stepModel.value = target
			return
		}

		isPending.value = true

		try {
			const invalid = await firstInvalidStep(target)

			stepModel.value = invalid ?? target

			if (invalid !== undefined) await focusError(invalid)
		} finally {
			isPending.value = false
		}
	}

	const handleStepClick = (target: number) => {
		goTo(target)
	}

	const handlePrev = () => {
		goTo(activeStep.value - 1)
	}

	const handleSubmit = async (index: number, e: ISubmitEventPromise) => {
		e.preventDefault()

		if (busy.value || isSubmitted.value || index !== activeStep.value) return

		isPending.value = true

		try {
			const { valid } = await e

			if (!valid) {
				await focusError(index)
			} else if (!isLast.value) {
				stepModel.value = index + 1
			} else {
				const invalid = await firstInvalidStep(index)

				if (invalid === undefined) {
					isSubmitted.value = true
					emits('submit', values.value)
				} else {
					stepModel.value = invalid
					await focusError(invalid)
				}
			}
		} finally {
			isPending.value = false
		}
	}

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const wizardStyles = computed(() => [props.style] as StyleValue)
	const wizardClasses = computed(() => [
		'origam-wizard-form',
		`origam-wizard-form--${props.orientation}`,
		props.class
	])

	/*********************************************************
	 * Expose
	 ********************************************************/
	defineExpose({
		filterProps
	})
</script>

<style
		lang="scss"
		scoped
>
	.origam-wizard-form {
		@at-root :global(#{&}) {
			display: flex;
			flex-direction: column;
			gap: var(--origam-space---4);
		}

		&--vertical {
			flex-direction: row;

			> .origam-stepper {
				width: auto;
			}
		}

		&__body {
			@at-root :global(#{&}) {
				flex: 1;
				min-width: 0;
			}
		}
	}
</style>

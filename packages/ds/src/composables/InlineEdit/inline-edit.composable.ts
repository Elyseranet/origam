import {
    computed,
    type ComputedRef,
    type MaybeRefOrGetter,
    nextTick,
    ref,
    type Ref,
    toValue,
    unref
} from 'vue'

import type { IUseInlineEditOptions, TInlineEditValidator } from '../../interfaces/InlineEdit/inline-edit.interface'

import { collectRuleErrors } from '../../utils/Commons/validation.util'

/*********************************************************
 * toDraft
 *
 * @description
 * Turns any model value into the string of the input. `null` and `undefined`
 * become an empty string.
 ********************************************************/
const toDraft = (value: unknown): string => {
    if (value === null || value === undefined) return ''
    return String(value)
}

/**
 * Headless edit-in-place state machine with four states (idle, editing, validating, error) and
 * four transitions: `edit`, `confirm`, `cancel` and `setValue`. It is input-agnostic: no DOM
 * reference, and it only v-models a value through a passed-in ref.
 *
 * Headless edit-in-place state machine.
 *
 * The composable owns the four states — IDLE / EDITING / VALIDATING /
 * ERROR — and the four transitions: `edit`, `confirm`, `cancel`,
 * `setValue`. It is **input-agnostic** (no DOM references) and only
 * reads the v-model value through the passed-in `Ref`. Components
 * plug their `<input>` value/oninput on the returned `draft` ref and
 * forward keyboard events to `confirm` / `cancel`.
 *
 * @example
 * ```ts
 * const model = ref('hello')
 * const {
 *     isEditing, draft, error, isPending,
 *     edit, confirm, cancel, setValue
 * } = useInlineEdit(model, {
 *     validate: (v) => v.length >= 3 || 'Min 3 chars',
 *     onConfirm: (v) => (model.value = v),
 * })
 * ```
 *
 * @example Basic inline edit field
 * ```vue
 * <script setup lang="ts">
 * import { ref } from 'vue'
 * import { useInlineEdit } from 'origam/composables'
 *
 * const model = ref('Hello world')
 *
 * const {
 *   isEditing, draft, error, isPending,
 *   edit, confirm, cancel, setValue
 * } = useInlineEdit(model, {
 *   validate: (v) => v.length >= 3 || 'Min 3 characters',
 *   onConfirm: (v) => { model.value = v },
 * })
 * </script>
 *
 * <template>
 *   <span v-if="!isEditing" @click="edit">{{ model }}</span>
 *   <div v-else>
 *     <input
 *       :value="draft"
 *       @input="setValue(($event.target as HTMLInputElement).value)"
 *       @keydown.enter="confirm"
 *       @keydown.escape="cancel"
 *     />
 *     <span v-if="error" role="alert">{{ error }}</span>
 *     <span v-if="isPending">Validating…</span>
 *   </div>
 * </template>
 * ```
 *
 * @example With async server validation
 * ```vue
 * <script setup lang="ts">
 * import { ref } from 'vue'
 * import { useInlineEdit } from 'origam/composables'
 *
 * const username = ref('alice')
 *
 * const { isEditing, draft, error, edit, confirm, cancel, setValue } =
 *   useInlineEdit(username, {
 *     validate: async (v) => {
 *       const res = await fetch(`/api/check-username?q=${v}`)
 *       const { available } = await res.json()
 *       return available || 'Username already taken'
 *     },
 *     onConfirm: (v) => { username.value = v },
 *   })
 * </script>
 * ```
 */
export function useInlineEdit (
    modelValue: Ref<string | number> | ComputedRef<string | number>,
    options: MaybeRefOrGetter<IUseInlineEditOptions> = {}
) {
    /*********************************************************
     * options must be re-read on every call, not snapshotted (#490)
     *
     * @description
     * `options` accepts `MaybeRefOrGetter` — a plain object still works
     * unchanged (existing consumers, this file's own test suite) — but
     * the SFC now passes a GETTER (`() => ({ rules: props.rules, … })`).
     * `resolveOptions()` re-runs `toValue()` at every call site below,
     * so `confirm()` always validates against the CURRENT `rules` /
     * `validate`, not the object captured when `useInlineEdit()` was
     * called once in `setup()`.
     * @description
     * Wrapping the WHOLE options bag in a getter — rather than wrapping
     * each of `rules` / `validate` / `trim` individually in its own
     * `MaybeRefOrGetter` — sidesteps a real footgun: `validate` is
     * ITSELF a function (`(value: string) => …`). `toValue()` treats
     * ANY function as a getter and calls it with zero arguments, so a
     * per-field `toValue(options.validate)` would invoke the consumer's
     * validator with `value === undefined` instead of returning it.
     ********************************************************/
    const resolveOptions = (): IUseInlineEditOptions => toValue(options)

    const trim = computed(() => resolveOptions().trim ?? true)

    const isEditing: Ref<boolean> = ref(false)
    const draft: Ref<string> = ref('')
    const error: Ref<string | null> = ref(null)
    const isPending: Ref<boolean> = ref(false)

    /*********************************************************
     * validationToken
     *
     * @description
     * Discards stale async validations. Each `confirm()` bumps it, and a
     * promise that resolves with an older token is ignored.
     ********************************************************/
    let validationToken = 0

    /*********************************************************
     * normalisedDraft
     *
     * @description
     * The string, trimmed when `trim` is set, used by the validator and by the
     * emitted value.
     ********************************************************/
    const normalisedDraft = computed<string>(() => trim.value ? draft.value.trim() : draft.value)

    /*********************************************************
     * isDraftEmpty
     *
     * @description
     * Whether the live draft would resolve to an empty string.
     ********************************************************/
    const isDraftEmpty = computed<boolean>(() => normalisedDraft.value.length === 0)

    /*********************************************************
     * edit
     *
     * @description
     * Enters edit mode. The value is copied into the draft, so the parent is
     * untouched until the user confirms.
     ********************************************************/
    const edit = (): void => {
        if (isEditing.value) return
        draft.value = toDraft(unref(modelValue))
        error.value = null
        isPending.value = false
        isEditing.value = true
    }

    /*********************************************************
     * setValue
     *
     * @description
     * Used by the slot binding and by the field.
     ********************************************************/
    const setValue = (next: string): void => {
        draft.value = next
        if (error.value !== null) {
            /*********************************************************
             * Stale error
             *
             * @description
             * Cleared as soon as the user types; the next confirm validates
             * again.
             ********************************************************/
            error.value = null
        }
    }

    /*********************************************************
     * cancel
     *
     * @description
     * Drops the draft and returns to display mode. Bumping the token cancels a
     * pending validation.
     ********************************************************/
    const cancel = (): void => {
        validationToken += 1
        isPending.value = false
        error.value = null
        isEditing.value = false
        draft.value = ''
        resolveOptions().onCancel?.()
    }

    /*********************************************************
     * runValidator
     *
     * @description
     * Gives the error message when the value is rejected, or `null` when it is
     * accepted or when there is no validator.
     *
     * @description
     * A validator that rejects without a message falls back to
     * `options.invalidMessage`. ⛔ This option keeps the composable free of
     * `useLocale()`, hence usable without `createOrigam()`;
     * `<origam-inline-edit>` fills it with its translation.
     ********************************************************/
    const runValidator = async (
        value: string,
        validator?: TInlineEditValidator
    ): Promise<string | null> => {
        if (!validator) return null
        const verdict = await validator(value)
        if (verdict === true) return null
        return typeof verdict === 'string'
            ? verdict
            : (resolveOptions().invalidMessage ?? 'Invalid value')
    }

    /*********************************************************
     * confirm
     *
     * @description
     * Validates the draft, then commits it through `onConfirm`. `rules` run
     * first and stop at the first failure; `validate` runs only when they all
     * pass.
     *
     * @description
     * The rules use `collectRuleErrors`, the loop of `useValidation`, so that
     * both treat a rule returning `false` the same way. ⛔ Only this pure loop
     * is shared: the composable stays independent from `ORIGAM_FORM_KEY` and
     * from the lifecycle hooks of `useValidation`.
     ********************************************************/
    const confirm = async (): Promise<boolean> => {
        if (!isEditing.value) return false

        const token = ++validationToken
        const next = normalisedDraft.value
        error.value = null

        /*********************************************************
         * Re-read NOW
         *
         * @description
         * Not the object captured when useInlineEdit() was called —
         * this is what makes a `rules`/`validate` swap after mount
         * take effect on the very next confirm() (#490).
         ********************************************************/
        const currentOptions = resolveOptions()
        const hasRules = currentOptions.rules && currentOptions.rules.length > 0
        const hasValidate = !!currentOptions.validate

        if (hasRules || hasValidate) {
            isPending.value = true
            let verdict: string | null = null
            try {
                verdict = (await collectRuleErrors(currentOptions.rules, next, 1))[0] ?? null
                if (verdict === null) {
                    verdict = await runValidator(next, currentOptions.validate)
                }
            } catch (err) {
                verdict = err instanceof Error ? err.message : String(err)
            }
            if (token !== validationToken) return false
            isPending.value = false
            if (verdict !== null) {
                error.value = verdict
                currentOptions.onError?.(verdict)
                return false
            }
        }

        isEditing.value = false
        currentOptions.onConfirm?.(next)
        draft.value = ''
        /*********************************************************
         * After the commit
         *
         * @description
         * One tick is awaited, so that consumers see the committed state.
         ********************************************************/
        await nextTick()
        return true
    }

    return {
        isEditing,
        draft,
        error,
        isPending,
        normalisedDraft,
        isDraftEmpty,
        edit,
        confirm,
        cancel,
        setValue
    }
}

/*********************************************************
 * #1849 / #1850 / #1857 — type-level test, checked by `npm run type-check -w origam`.
 *
 * @description
 * Never run: it only has to COMPILE. Each line reproduces what a consumer
 * writes in a template (the props object vue-tsc checks against the published
 * `.vue.d.ts`). The `@ts-expect-error` lines are the negative controls.
 ********************************************************/
import type OrigamBlockquote from '../../components/Blockquote/OrigamBlockquote.vue'
import type OrigamBtn from '../../components/Btn/OrigamBtn.vue'
import type OrigamBtnGroup from '../../components/Btn/OrigamBtnGroup.vue'
import type OrigamKbd from '../../components/Kbd/OrigamKbd.vue'
import type OrigamNumberField from '../../components/NumberField/OrigamNumberField.vue'
import type OrigamPasswordField from '../../components/PasswordField/OrigamPasswordField.vue'
import type OrigamSelect from '../../components/Select/OrigamSelect.vue'
import type OrigamTextField from '../../components/TextField/OrigamTextField.vue'

type TProps<T extends abstract new (...args: any) => any> = InstanceType<T>['$props']

/*********************************************************
 * #1850 / #1857
 *
 * @description
 * Native input attributes on TextField and its descendants.
 ********************************************************/
export const textField: TProps<typeof OrigamTextField> = {
    inputMode: 'numeric', pattern: '[0-9]{6}', maxlength: 6, minlength: 2, spellcheck: false,
    autocomplete: 'one-time-code', autocapitalize: 'off', enterkeyhint: 'done',
    min: 0, max: '10', step: 'any', list: 'options', multiple: true, accept: 'image/*'
}
export const passwordField: TProps<typeof OrigamPasswordField> = { inputMode: 'text', autocomplete: 'current-password', maxlength: 64 }

// @ts-expect-error — not an HTML inputmode value.
export const badInputMode: TProps<typeof OrigamTextField> = { inputMode: 'numerical' }

/*********************************************************
 * Select
 *
 * @description
 * Keeps its boolean combobox `autocomplete` (owner decision, 2026-12-08).
 ********************************************************/
export const select: TProps<typeof OrigamSelect> = { autocomplete: true, multiple: true }
// @ts-expect-error — Select's `autocomplete` is the combobox boolean, not the native string.
export const selectString: TProps<typeof OrigamSelect> = { autocomplete: 'off' }

/*********************************************************
 * NumberField
 *
 * @description
 * Keeps its numeric min/max/step.
 ********************************************************/
export const numberField: TProps<typeof OrigamNumberField> = { min: 0, max: 10, step: 1 }

/*********************************************************
 * #1849
 *
 * @description
 * A variant declared by the theme (`theme.variants['origam-btn'].primary`) is accepted; the built-in ones stay valid.
 ********************************************************/
export const btn: TProps<typeof OrigamBtn> = { variant: 'primary' }
export const btnBuiltIn: TProps<typeof OrigamBtn> = { variant: 'outlined' }
export const btnGroup: TProps<typeof OrigamBtnGroup> = { variant: 'quiet' }
export const kbd: TProps<typeof OrigamKbd> = { variant: 'custom' }
export const blockquote: TProps<typeof OrigamBlockquote> = { variant: 'custom' }
// @ts-expect-error — a variant is a string.
export const btnNumber: TProps<typeof OrigamBtn> = { variant: 3 }

import type { TValidationRule } from '../../types/Commons/validation.type'

/*********************************************************
 * collectRuleErrors
 *
 * @description
 * Runs validation rules on a value and returns the error messages,
 * up to `maxErrors`.
 *
 * @remarks
 * Single rule loop shared by `useValidation` and `useInlineEdit`, so
 * the two cannot diverge on the `false` case. A rule may be a plain
 * value (coerced to a function), `false` fails with an empty
 * message, and a verdict that is neither boolean nor string is
 * reported then ignored.
 *
 * The value is read once, before the loop: one validation pass
 * judges one value, even if the model changes while an async rule is
 * pending. Pure and non-reactive, so `useInlineEdit` can use it
 * without coupling to the form provider.
 *
 * @param rules Validation rules to run in order.
 * @param value Value to validate.
 * @param maxErrors Maximum number of messages; 1 by default.
 * @returns Resolves with the error messages, empty when valid.
 ********************************************************/
export async function collectRuleErrors (
    rules: Array<TValidationRule> | undefined,
    value: unknown,
    maxErrors = 1
): Promise<Array<string>> {
    const errors: Array<string> = []

    if (!rules) return errors

    for (const rule of rules) {
        if (errors.length >= maxErrors) break

        const handler = typeof rule === 'function' ? rule : () => rule
        const result = await handler(value)

        if (result === true) continue

        if (result !== false && typeof result !== 'string') {

            console.warn(`${result} is not a valid value. Rule functions must return boolean true or a string.`)

            continue
        }

        errors.push(result || '')
    }

    return errors
}

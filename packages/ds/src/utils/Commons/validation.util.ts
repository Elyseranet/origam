import type { TValidationRule } from '../../types/Commons/validation.type'

/*********************************************************
 * collectRuleErrors
 *
 * @description
 * Runs validation rules on a value and returns the error messages,
 * up to `maxErrors`.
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

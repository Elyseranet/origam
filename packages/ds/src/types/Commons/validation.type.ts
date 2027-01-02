import { VALIDATE_ON } from '../../enums/Commons/validation.enum'

export type TValidateOn = `${VALIDATE_ON}`

/*********************************************************
 * TValidationRuleResult
 *
 * @description
 * Result of a validation rule: `true` passes, `false` fails without a message,
 * a string fails with that message.
 ********************************************************/
export type TValidationRuleResult =
    /*********************************************************
     * boolean
     *
     * @description
     * true passes; false fails without a message.
     ********************************************************/
    boolean |
    /*********************************************************
     * string
     *
     * @description
     * The rule fails with this message.
     ********************************************************/
    string

/*********************************************************
 * TValidationRule
 *
 * @description
 * Rule accepted by `rules`: a sync or async function checking the value, or
 * directly a result.
 *
 * @remarks
 * Any non-function is coerced to `() => value`, which allows
 * `:rules="[serverError || true]"` without a closure.
 * @value (value: any) => TValidationRuleResult | Promise<TValidationRuleResult> :: Function that checks the value, synchronous or asynchronous.
 ********************************************************/
export type TValidationRule =
    | ((value: any) => TValidationRuleResult | Promise<TValidationRuleResult>)
    | TValidationRuleResult

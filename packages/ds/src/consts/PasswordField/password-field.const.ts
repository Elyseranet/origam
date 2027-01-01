import { PASSWORD_STRENGTH_LEVEL } from '../../enums/PasswordField/password-field.enum'

import type { IPasswordRequirement } from '../../interfaces/PasswordField/password-requirement.interface'
import type {
    TPasswordStrengthLevel,
    TPasswordStrengthScore
} from '../../types/PasswordField/password-field.type'

/*********************************************************
 * PASSWORD_MIN_LENGTH
 *
 * @description
 * Minimum password length counted by the strength score and the
 * default requirements.
 *
 * @remarks
 * Also the length of the default `min-length` requirement, so the
 * checklist and the strength bar cannot drift apart.
 ********************************************************/
export const PASSWORD_MIN_LENGTH = 8
/*********************************************************
 * PASSWORD_STRONG_LENGTH
 *
 * @description
 * Password length that counts as strong in the strength score.
 ********************************************************/
export const PASSWORD_STRONG_LENGTH = 12

/*********************************************************
 * PASSWORD_PATTERN_DIGIT
 *
 * @description
 * Tests for a digit in a password.
 *
 * @remarks
 * No `g` flag on any of these patterns: a global or sticky regex
 * would carry `lastIndex` between `.test()` calls.
 ********************************************************/
export const PASSWORD_PATTERN_DIGIT = /\d/
/*********************************************************
 * PASSWORD_PATTERN_LOWERCASE
 *
 * @description
 * Tests for a lowercase letter in a password.
 ********************************************************/
export const PASSWORD_PATTERN_LOWERCASE = /[a-z]/
/*********************************************************
 * PASSWORD_PATTERN_UPPERCASE
 *
 * @description
 * Tests for an uppercase letter in a password.
 ********************************************************/
export const PASSWORD_PATTERN_UPPERCASE = /[A-Z]/
/*********************************************************
 * PASSWORD_PATTERN_SPECIAL
 *
 * @description
 * Tests for a character that is neither a letter nor a digit.
 ********************************************************/
export const PASSWORD_PATTERN_SPECIAL = /[^A-Za-z0-9]/

/*********************************************************
 * PASSWORD_STRENGTH_MAX_SCORE
 *
 * @description
 * Highest score `computeStrength()` can return — also the number of
 * segments the strength bar paints, so the two are the same number by
 * construction rather than by coincidence.
 ********************************************************/
export const PASSWORD_STRENGTH_MAX_SCORE = 4

/*********************************************************
 * PASSWORD_STRENGTH_LEVEL_BY_SCORE
 *
 * @description
 * Strength level shown for each password score from 0 to 4.
 *
 * @remarks
 * The whole 0..4 domain is enumerated so a new score cannot silently
 * fall through to the wrong level.
 ********************************************************/
export const PASSWORD_STRENGTH_LEVEL_BY_SCORE: Record<TPasswordStrengthScore, TPasswordStrengthLevel> = {
    /*********************************************************
     * 0
     *
     * @description
     * A score of 0 is rated weak.
     ********************************************************/
    0: PASSWORD_STRENGTH_LEVEL.WEAK,
    /*********************************************************
     * 1
     *
     * @description
     * A score of 1 is rated weak.
     ********************************************************/
    1: PASSWORD_STRENGTH_LEVEL.WEAK,
    /*********************************************************
     * 2
     *
     * @description
     * A score of 2 is rated fair.
     ********************************************************/
    2: PASSWORD_STRENGTH_LEVEL.FAIR,
    /*********************************************************
     * 3
     *
     * @description
     * A score of 3 is rated good.
     ********************************************************/
    3: PASSWORD_STRENGTH_LEVEL.GOOD,
    /*********************************************************
     * 4
     *
     * @description
     * A score of 4 is rated strong.
     ********************************************************/
    4: PASSWORD_STRENGTH_LEVEL.STRONG
}

/*********************************************************
 * DEFAULT_PASSWORD_REQUIREMENTS
 *
 * @description
 * Used when the consumer passes `requirements: true` to
 * `<OrigamPasswordField>` (no explicit array).
 *
 * @description
 * Mirrors the legacy `need*` flag set but exposed as composable
 * predicates so the new inline checklist UI can iterate them
 * generically.
 *
 * @description
 * Intentionally not localised here — labels are picked up via the
 * `t()` helper at render time when consumers want i18n. The defaults
 * carry English strings so a bare `requirements: true` still renders
 * something sensible.
 *
 * @description
 * Co-located with the rest of the project's constants (`src/consts/`)
 * per the global CLAUDE.md "Constants ONLY in `src/consts/`" rule.
 ********************************************************/
export const DEFAULT_PASSWORD_REQUIREMENTS: IPasswordRequirement[] = [
    /*********************************************************
     * min-length
     *
     * @description
     * At least the minimum number of characters.
     ********************************************************/
    {
        id: 'min-length',
        label: '',
        labelKey: 'origam.password_field.requirement_min_length',
        labelParams: {count: PASSWORD_MIN_LENGTH},
        test: (v: string) => (v ?? '').length >= PASSWORD_MIN_LENGTH
    },
    /*********************************************************
     * uppercase
     *
     * @description
     * At least one uppercase letter.
     ********************************************************/
    {
        id: 'uppercase',
        label: '',
        labelKey: 'origam.password_field.requirement_uppercase',
        test: (v: string) => PASSWORD_PATTERN_UPPERCASE.test(v ?? '')
    },
    /*********************************************************
     * number
     *
     * @description
     * At least one digit.
     ********************************************************/
    {
        id: 'number',
        label: '',
        labelKey: 'origam.password_field.requirement_number',
        test: (v: string) => PASSWORD_PATTERN_DIGIT.test(v ?? '')
    },
    /*********************************************************
     * special
     *
     * @description
     * At least one special character.
     ********************************************************/
    {
        id: 'special',
        label: '',
        labelKey: 'origam.password_field.requirement_special',
        test: (v: string) => PASSWORD_PATTERN_SPECIAL.test(v ?? '')
    }
]

/*********************************************************
 * REQUIREMENT_MIN_LENGTH / REQUIREMENT_TINY / REQUIREMENT_UPPERCASE /
 * REQUIREMENT_NUMBER / REQUIREMENT_SPECIAL
 *
 * @description
 * Password strength requirement descriptors used by `<OrigamPasswordField>`.
 *
 * @description
 * Each entry exposes:
 *   - `key`     — internal identifier matched by `infos[key]` and the
 *                 `validation.must_contains` locale interpolation.
 *   - `message` — human-readable label for the validation message
 *                 ("must contain a number", etc.).
 *   - `icon`    — single-character glyph rendered inside the requirements
 *                 popup tile.
 *   - `reg`     — regex evaluated against the current input value.
 *
 * @description
 * The minimum length is the only parametric requirement, exposed as a
 * factory so the message / icon / regex can interpolate the configured
 * length per-instance.
 ********************************************************/

/*********************************************************
 * DEFAULT_MIN_LENGTH
 *
 * @description
 * Minimum length required when `requirements` is on and no
 * `minLength` is given.
 ********************************************************/
export const DEFAULT_MIN_LENGTH = 8

export const REQUIREMENT_MIN_LENGTH = (length: number) => ({
    key: 'minLength',
    messageKey: 'origam.password_field.message_min_length',
    count: length,
    icon: `+${length}`,
    reg: new RegExp(`(.{${length},})`)
})

export const REQUIREMENT_TINY = {
    key: 'tiny',
    /*********************************************************
     * messageKey
     *
     * @description
     * Translation key of the lowercase letter validation message.
     ********************************************************/
    messageKey: 'origam.password_field.message_tiny',
    icon: 'a',
    reg: /(?=.*[a-z])/
} as const

export const REQUIREMENT_UPPERCASE = {
    key: 'uppercase',
    /*********************************************************
     * messageKey
     *
     * @description
     * Translation key of the uppercase letter validation message.
     ********************************************************/
    messageKey: 'origam.password_field.message_uppercase',
    icon: 'A',
    reg: /(?=.*[A-Z])/
} as const

export const REQUIREMENT_NUMBER = {
    key: 'number',
    /*********************************************************
     * messageKey
     *
     * @description
     * Translation key of the digit validation message.
     ********************************************************/
    messageKey: 'origam.password_field.message_number',
    icon: '1',
    /*********************************************************
     * reg
     *
     * @description
     * Matches a value containing a digit.
     ********************************************************/
    reg: /(?=.*\d)/
} as const

export const REQUIREMENT_SPECIAL = {
    key: 'special',
    /*********************************************************
     * messageKey
     *
     * @description
     * Translation key of the special character validation message.
     ********************************************************/
    messageKey: 'origam.password_field.message_special',
    icon: '@',
    reg: /(?=.*[^a-zA-Z0-9\s])/
} as const

/*********************************************************
 * Default password field icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const PASSWORD_FIELD_CHECK_CIRCLE_OUTLINE_ICON = 'M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z'
export const PASSWORD_FIELD_CLOSE_CIRCLE_OUTLINE_ICON = 'M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2C6.47,2 2,6.47 2,12C2,17.53 6.47,22 12,22C17.53,22 22,17.53 22,12C22,6.47 17.53,2 12,2M14.59,8L12,10.59L9.41,8L8,9.41L10.59,12L8,14.59L9.41,16L12,13.41L14.59,16L16,14.59L13.41,12L16,9.41L14.59,8Z'
export const PASSWORD_FIELD_EYE_OFF_ICON = 'M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z'
export const PASSWORD_FIELD_EYE_OUTLINE_ICON = 'M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z'

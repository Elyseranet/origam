
import {
    PASSWORD_MIN_LENGTH,
    PASSWORD_PATTERN_DIGIT,
    PASSWORD_PATTERN_LOWERCASE,
    PASSWORD_PATTERN_SPECIAL,
    PASSWORD_PATTERN_UPPERCASE,
    PASSWORD_STRENGTH_LEVEL_BY_SCORE,
    PASSWORD_STRENGTH_MAX_SCORE,
    PASSWORD_STRONG_LENGTH
} from '../../consts/PasswordField/password-field.const'

import { PASSWORD_STRENGTH_LEVEL } from '../../enums/PasswordField/password-field.enum'
import type { IPasswordStrength } from '../../interfaces/PasswordField/password-strength.interface'
import type { TPasswordStrengthScore } from '../../types/PasswordField/password-field.type'

/*********************************************************
 * computeStrength
 *
 * @description
 * Pure function, not a composable despite its location: scores a password and returns `{
 * score, level }`, where `level` is a `PASSWORD_STRENGTH_LEVEL`. The score adds independent
 * criteria (minimum length, strong length, digits, mixed case); an empty, `null` or
 * `undefined` input gives 0.
 *
 * Fonction PURE — pas un composable malgre son emplacement. Note un mot de
 * passe et retourne `{ score, level }`, ou `level` est une valeur de
 * `PASSWORD_STRENGTH_LEVEL`.
 *
 * @description
 * Le score additionne des criteres independants : longueur minimale, longueur
 * forte, presence de chiffres, melange de casse. Une chaine vide, `null` ou
 * `undefined` donnent 0 et `WEAK` — l'appelant n'a donc jamais a garder la
 * valeur avant d'appeler.
 *
 * @description
 * ⛔ Ce n'est pas une mesure d'entropie et ca ne pretend pas en etre une :
 * c'est un indicateur d'interface, a ne pas confondre avec une politique de
 * securite cote serveur.
 *
 * @example
 * ```ts
 * import { computeStrength } from 'origam/composables'
 *
 * computeStrength('')                   // { score: 0, level: 'weak' }
 * computeStrength('Tr0ub4dor&3-horse')  // { score: 4, level: 'strong' }
 * ```
 *
 * @example Reactive strength indicator
 * ```vue
 * <script setup lang="ts">
 * import { computed, ref } from 'vue'
 * import { computeStrength } from 'origam/composables'
 *
 * const password = ref('')
 * const strength = computed(() => computeStrength(password.value))
 * </script>
 *
 * <template>
 *   <origam-password-field v-model="password" label="Password" />
 *   <p>Score: {{ strength.score }} / 4 — {{ strength.level }}</p>
 * </template>
 * ```
 ********************************************************/
export function computeStrength (value: string | null | undefined): IPasswordStrength {
    const v = (value ?? '').toString()

    if (v.length === 0) {
        return { score: 0, level: PASSWORD_STRENGTH_LEVEL.WEAK }
    }

    let raw = 0
    if (v.length >= PASSWORD_MIN_LENGTH) raw += 1
    if (v.length >= PASSWORD_STRONG_LENGTH) raw += 1
    if (PASSWORD_PATTERN_DIGIT.test(v)) raw += 1
    if (PASSWORD_PATTERN_LOWERCASE.test(v) && PASSWORD_PATTERN_UPPERCASE.test(v)) raw += 1
    if (PASSWORD_PATTERN_SPECIAL.test(v)) raw += 1

    const score = (raw > PASSWORD_STRENGTH_MAX_SCORE ? PASSWORD_STRENGTH_MAX_SCORE : raw) as TPasswordStrengthScore

    return { score, level: PASSWORD_STRENGTH_LEVEL_BY_SCORE[score] }
}

export { DEFAULT_PASSWORD_REQUIREMENTS } from '../../consts/PasswordField/password-field.const'

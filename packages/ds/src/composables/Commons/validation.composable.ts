import { useToggleScope } from './toggleScope.composable'
import { useVModel } from './vModel.composable'

import { ORIGAM_FORM_KEY } from '../../consts/Commons/form.const'

import type { IValidationProps } from '../../interfaces/Commons/validation.interface'

import { wrapInArray } from '../../utils/Commons/commons.util'
import { getCurrentInstance, getCurrentInstanceName, getUid } from '../../utils/Commons/getCurrentInstance.util'
import { collectRuleErrors } from '../../utils/Commons/validation.util'

import {
    computed,
    inject,
    MaybeRef,
    nextTick,
    onBeforeMount,
    onBeforeUnmount,
    onMounted,
    ref,
    shallowRef,
    unref,
    watch
} from 'vue'

/*********************************************************
 * useValidation
 *
 * @description
 * Validation engine of a field: runs `props.rules` against the value, registers with the
 * surrounding `OrigamForm`, and exposes `isValid`, `isDirty`, `isPristine`, `errorMessages`
 * and `validationClasses`. `validateOn` decides when validation re-runs.
 *
 * Moteur de validation d'un champ : execute `props.rules` contre
 * `validationValue`/`modelValue`, s'enregistre aupres du `OrigamForm`
 * ambiant (`ORIGAM_FORM_KEY`) via `register`/`unregister`/`update`, et
 * expose `isValid`/`isDirty`/`isPristine`/`errorMessages`/`validationClasses`.
 * `validateOn` (`'input'|'blur'|'submit'|'lazy'`, ou heritee du form
 * parent) pilote QUAND `validate()` se redeclenche automatiquement — via
 * `useToggleScope` pour n'ecouter que les axes concernes.
 *
 * @description
 * `isValid` peut valoir `undefined` (ni valide ni invalide) : c'est l'etat
 * "pas encore juge" d'un champ vierge (`isPristine`) sans erreur interne
 * ni mode `lazy` — a distinguer explicitement de `true`/`false` cote
 * consommateur. Le `watch([isValid, errorMessages], …)` qui notifie le
 * form est deliberement differe a `onMounted` (voir la banniere
 * "DEFERRED TO onMounted" plus bas dans le corps) pour la meme raison
 * ADR-005 que `useSelectLink` : une lecture
 * `immediate` en plein `setup()` figerait `isValid` AVANT que le
 * resolveur de theme ait patché `props.error`.
 ********************************************************/
export function useValidation (props: IValidationProps, name = getCurrentInstanceName(), id: MaybeRef<string | number> = getUid()) {
    const model = useVModel(props, 'modelValue')
    const validationModel = computed(() => {
        return props.validationValue === undefined ? model.value : props.validationValue
    })
    const form = inject(ORIGAM_FORM_KEY, null)
    const internalErrorMessages = ref<Array<string>>([])
    const isPristine = shallowRef(true)
    const isDirty = computed(() => {
        return !!(
            wrapInArray(model.value === '' ? null : model.value).length ||
            wrapInArray(validationModel.value === '' ? null : validationModel.value).length
        )
    })
    const isDisabled = computed(() => {
        return !!(props.disabled || form?.isDisabled.value)
    })
    const isReadonly = computed(() => {
        return !!(props.readonly || form?.isReadonly.value)
    })
    const maxErrors = computed(() => {
        return props.maxErrors ?? 1
    })
    const errorMessages = computed(() => {
        return props.errorMessages?.length
            ? wrapInArray(props.errorMessages).concat(internalErrorMessages.value).slice(0, Math.max(0, +maxErrors.value))
            : internalErrorMessages.value
    })
    const validateOn = computed(() => {
        let value = (props.validateOn ?? form?.validateOn.value) || 'input'
        if (value === 'lazy') value = 'input lazy'
        const set = new Set(value?.split(' ') ?? [])

        return {
            blur: set.has('blur') || set.has('input'),
            input: set.has('input'),
            submit: set.has('submit'),
            lazy: set.has('lazy')
        }
    })
    const isValid = computed(() => {
        if (props.error || props.errorMessages?.length) return false
        if (!props.rules?.length) return true
        if (isPristine.value) {
            return internalErrorMessages.value.length || validateOn.value.lazy ? undefined : true
        } else {
            return !internalErrorMessages.value.length
        }
    })
    const isValidating = shallowRef(false)
    const validationClasses = computed(() => {
        return {
            [`${name}--error`]: isValid.value === false,
            [`${name}--dirty`]: isDirty.value,
            [`${name}--disabled`]: isDisabled.value,
            [`${name}--readonly`]: isReadonly.value
        }
    })

    const vm = getCurrentInstance('validation')
    const uid = computed(() => props.name ?? unref(id))

    onBeforeMount(() => {
        form?.register({
            id: uid.value,
            vm,
            validate,
            reset,
            resetValidation
        })
    })

    onBeforeUnmount(() => {
        form?.unregister(uid.value)
    })

    onMounted(async () => {
        if (!validateOn.value.lazy) {
            await validate(true)
        }
        form?.update(uid.value, isValid.value, errorMessages.value)
    })

    /*********************************************************
     *  MODE `input` — le report au blur ne vaut QUE pendant la saisie
     *
     *  @description
     *  Vider un champ met son modele a une valeur nullish. Tant que le
     *  champ a le FOCUS, relancer les regles immediatement ferait crier
     *  « requis » au milieu de la frappe : la validation est donc differee
     *  au blur (branche `props.focused`). Ce report est delibere et sain.
     *
     *  @description
     *  ⛔ Il n'a en revanche AUCUN sens quand le champ n'a PAS le focus :
     *  personne n'est en train de saisir. C'est le cas d'un effacement
     *  PROGRAMMATIQUE — parent qui remet le `v-model` a `null`, effacement
     *  externe, chargement de donnees. Une troisieme branche vide laissait
     *  alors l'etat de validation PERIME, mesure dans les deux sens (#702) :
     *  une regle `required` ne se redeclenchait jamais (le champ vide
     *  restait `isValid: true`), et un message d'erreur affiche avant
     *  l'effacement restait a l'ecran alors que la regle repassait sur
     *  `null`. Le `form?.update()` du `<origam-form>` parent n'etait pas
     *  notifie non plus — l'agregat du formulaire restait valide sur un
     *  champ vide.
     ********************************************************/
    useToggleScope(() => validateOn.value.input, () => {
        watch(validationModel, () => {
            if (validationModel.value == null && props.focused) {
                const unwatch = watch(() => props.focused, val => {
                    if (!val) validate()

                    unwatch()
                })
            } else {
                validate()
            }
        })
    })

    useToggleScope(() => validateOn.value.blur, () => {
        watch(() => props.focused, val => {
            if (!val) validate()
        })
    })

    /*********************************************************
     *  DEFERRED TO onMounted — NOT AN OPTIMISATION
     *
     *  @description
     *  `watch([isValid, errorMessages], cb)` reads both sources synchronously
     *  the instant it is created, to seed `oldValue`. `isValid` is a
     *  `computed()` that reads `props.error` (among other props). Creating
     *  this watch at the top level of `setup()` forced that seeding read
     *  before Vue's `beforeCreate` hook runs, which is where the ADR-005
     *  theme resolver patches `instance.props`. A `computed` caches whatever
     *  its first evaluation saw and only invalidates on a tracked dependency
     *  change; the resolver's `Object.defineProperty` patch is not one on a
     *  static mount with no parent re-render, so `isValid` stayed cached at
     *  its pre-theme value forever — a theme naming `error` on Input (or any
     *  other `useValidation` consumer) never flipped the `--error` class.
     *  Deferring this watch to `onMounted` — right after the existing
     *  `onMounted` above, which already performs the FIRST `form?.update`
     *  call explicitly — delays its seeding read to after the component's
     *  first render, which is already past `beforeCreate`.
     ********************************************************/
    onMounted(() => {
        watch([isValid, errorMessages], () => {
            form?.update(uid.value, isValid.value, errorMessages.value)
        })
    })

    const reset = async () => {
        model.value = null
        await nextTick()
        await resetValidation()
    }

    const resetValidation = async () => {
        isPristine.value = true
        if (!validateOn.value.lazy) {
            await validate(true)
        } else {
            internalErrorMessages.value = []
        }
    }

    const validate = async (silent = false) => {
        isValidating.value = true

        internalErrorMessages.value = await collectRuleErrors(props.rules, validationModel.value, +(props.maxErrors ?? 1))

        isValidating.value = false
        isPristine.value = silent

        return internalErrorMessages.value
    }

    return {
        errorMessages,
        isDirty,
        isDisabled,
        isReadonly,
        isPristine,
        isValid,
        isValidating,
        reset,
        resetValidation,
        validate,
        validationClasses
    }
}

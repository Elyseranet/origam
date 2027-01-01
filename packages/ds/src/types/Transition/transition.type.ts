import OrigamTransition from '../../components/Transition/OrigamTransition.vue'
import { TRANSITION_MODE } from '../../enums/Transition/transition.enum'

import { Component, TransitionProps } from 'vue'

export type TTransitionMode = `${TRANSITION_MODE}`

/*********************************************************
 * TTransitionProps
 *
 * @description
 * Vue transition props, plus an optional custom transition `component`.
 ********************************************************/
export type TTransitionProps = TransitionProps & {
    component?: Component
}

/*********************************************************
 * TOrigamTransition
 *
 * @description
 * Instance type of `<OrigamTransition>`, for typing a template ref.
 ********************************************************/
export type TOrigamTransition = InstanceType<typeof OrigamTransition>

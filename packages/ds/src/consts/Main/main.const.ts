import type { InjectionKey, Ref } from 'vue'

/*********************************************************
 * ORIGAM_MAIN_LANDMARK_KEY
 *
 * @description
 * `true` under an element rendered as `<main>`: `OrigamMain` and
 * `OrigamPage` read it so a page never carries two `main` landmarks.
 ********************************************************/
export const ORIGAM_MAIN_LANDMARK_KEY: InjectionKey<Ref<boolean>> = Symbol.for('origam:main-landmark')

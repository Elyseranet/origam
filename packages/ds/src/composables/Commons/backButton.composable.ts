import { nextTick, onScopeDispose } from 'vue'
import type { Router } from 'vue-router'
import { IN_BROWSER } from '../../consts/Commons/commons.const'

/*********************************************************
 * inTransition
 *
 * @description
 * Module-scoped and shared by every `useBackButton` call: an app has one back
 * button and one `popstate` listener.
 ********************************************************/
let inTransition = false

/*********************************************************
 * useBackButton
 *
 * @description
 * Wires a `popstate` listener + router navigation guard so a consumer
 * (e.g. a Dialog / Sheet / Bottom-sheet) can intercept the native
 * back-button gesture and run its own close callback instead of
 * letting the browser navigate away.
 * `cb` follows the vue-router guard convention: returning `false` cancels the navigation, any other
 * value lets it through.
 * Independent from `useRoute` / `useRouter` / `useLink` — does not
 * delegate to any of them.
 *
 * @param router Router whose navigation is guarded; without one only
 * `popstate` is listened to.
 * @param cb Called on a back navigation; return `false` to cancel
 * it.
 ********************************************************/
export function useBackButton (router: Router | undefined, cb: () => boolean | void) {
    let popped = false
    let removeBefore: (() => void) | undefined
    let removeAfter: (() => void) | undefined

    /*********************************************************
     * poppedReset — la macrotache de `onPopstate` (#779)
     *
     * @description
     * `onScopeDispose` existait deja ici, mais pour les listeners et les
     * gardes de route, jamais pour cette tache-la : son handle n'etait
     * capture nulle part. Site exactement du type qu'une heuristique PAR
     * FICHIER blanchit.
     *
     * @description
     * Rien d'observable ne change : la continuation remet a `false` un
     * `popped` local que plus personne ne lit une fois le listener
     * `popstate` retire — ce que le meme `onScopeDispose` fait deux
     * lignes plus bas.
     *
     * ⛔ Le `setTimeout` du garde `beforeEach`, lui, N'EST PAS annule —
     * voir le commentaire a son emplacement.
     ********************************************************/
    let poppedReset: ReturnType<typeof setTimeout> | undefined

    const decide = () => (popped ? cb() : undefined)

    /*********************************************************
     * guard — garde `beforeEach`, aplati au niveau du composable (#1390)
     *
     * @description
     * Sonar S2004 : la fonction etait imbriquee a plus de 4 niveaux. Meme
     * corps, nomme ici, sans changement d'ordre d'evaluation.
     ********************************************************/
    const guard = () => {
        let result: boolean | void | Promise<boolean | void>
        if (!inTransition) {
            /*********************************************************
             * ⛔ CETTE macrotache-ci reste NUE, et c'est voulu (#779)
             *
             * @description
             * Elle ne differe pas un effet cosmetique : elle DOIT
             * resoudre la promesse du garde, sans quoi la
             * navigation vue-router reste suspendue pour toujours —
             * le routeur attend cette resolution. L'annuler au demontage
             * remplacerait une tache d'une macrotache par une
             * navigation morte : strictement pire que la fuite.
             *
             * @description
             * Le demontage retire deja le garde
             * (`removeBefore?.()` plus bas), donc plus AUCUNE
             * nouvelle tache n'est armee apres lui ; seule celle
             * eventuellement en vol se termine, et elle doit se
             * terminer.
             *
             * @description
             * Meme forme que les rAF attendus de
             * `useScrolling.finishScrolling` : un ordonnanceur dont
             * la continuation est un CONTRAT, pas un effet
             * differe.
             ********************************************************/
            result = new Promise((resolve) => {
                setTimeout(() => resolve(decide()))
            })
        } else {
            result = decide()
        }
        inTransition = true

        return result
    }

    if (IN_BROWSER) {
        nextTick(() => {
            window.addEventListener('popstate', onPopstate)
            if (router) {
                removeBefore = router.beforeEach(guard)
                removeAfter = router.afterEach(() => {
                    inTransition = false
                })
            }
        })
        onScopeDispose(() => {
            window.removeEventListener('popstate', onPopstate)
            removeBefore?.()
            removeAfter?.()
            clearTimeout(poppedReset)
        })
    }

    const onPopstate = (e: PopStateEvent) => {
        if (e.state?.replaced) return

        popped = true
        poppedReset = setTimeout(() => (popped = false))
    }
}

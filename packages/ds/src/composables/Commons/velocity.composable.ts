import { HISTORY, HORIZON } from '../../consts/Commons/commons.const'
import type { ISample } from '../../interfaces/Commons/commons.interface'

import { CircularBuffer } from '../../classes/Commons/circular-buffer.class'

import { oops } from '../../utils/Commons/commons.util'
import { calculateImpulseVelocity } from '../../utils/Commons/velocity.util'

/*********************************************************
 * useVelocity
 *
 * @description
 * Tracks a sliding history of touch positions per touch identifier and computes an impulse
 * velocity from the most recent samples, which `useTouch` uses to detect a fling at the end of
 * a gesture.
 *
 * Suit un historique glissant (`CircularBuffer`, taille `HISTORY`) de
 * positions par identifiant de touch (`addMovement`) et calcule une
 * vitesse d'impulsion (`getVelocity`) a partir des seuls echantillons
 * dans la fenetre `HORIZON` la plus recente — utilise par `useTouch` pour
 * detecter un "fling" (swipe rapide) en fin de geste.
 *
 * @description
 * ⛔ `getVelocity(id)` LEVE si aucun echantillon n'existe pour cet `id` —
 * un appelant doit avoir appele `addMovement` au moins une fois pour ce
 * touch avant, et ne jamais appeler `getVelocity` apres `endTouch` (qui
 * supprime l'historique de l'id). `direction` est une propriete calculee
 * a chaque lecture (pas mise en cache), derivee du plus grand des deux
 * axes x/y.
 ********************************************************/
export function useVelocity () {
    const touches: Record<number, CircularBuffer<[number, Touch]> | undefined> = {}

    function addMovement (e: TouchEvent) {
        Array.from(e.changedTouches).forEach(touch => {
            const samples = touches[touch.identifier] ?? (touches[touch.identifier] = new CircularBuffer(HISTORY))
            samples.push([e.timeStamp, touch])
        })
    }

    function endTouch (e: TouchEvent) {
        Array.from(e.changedTouches).forEach(touch => {
            delete touches[touch.identifier]
        })
    }

    function getVelocity (id: number) {
        const samples = touches[id]?.values().reverse()

        if (!samples) {
            throw new Error(`No samples for touch id ${id}`)
        }

        const newest = samples[0]
        const x: Array<ISample> = []
        const y: Array<ISample> = []
        for (const val of samples) {
            if (newest[0] - val[0] > HORIZON) break

            x.push({t: val[0], d: val[1].clientX})
            y.push({t: val[0], d: val[1].clientY})
        }

        return {
            x: calculateImpulseVelocity(x),
            y: calculateImpulseVelocity(y),
            get direction () {
                const {x, y} = this
                const [absX, absY] = [Math.abs(x), Math.abs(y)]

                if (absX > absY && x >= 0) return 'right'
                if (absX > absY && x <= 0) return 'left'
                if (absY > absX && y >= 0) return 'down'
                if (absY > absX && y <= 0) return 'up'
                return oops()
            }
        }
    }

    return {addMovement, endTouch, getVelocity}
}

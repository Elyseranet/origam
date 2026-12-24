import type { EffectScope } from 'vue'
import { effectScope, nextTick, onScopeDispose, watchEffect } from 'vue'
import { IN_BROWSER } from '../../consts/Commons/commons.const'
import { SCROLL_STRATEGIES } from '../../consts/Commons/scroll.const'
import type { IScrollStrategyData, IScrollStrategyProps } from '../../interfaces/Commons/scroll.interface'

/*********************************************************
 * useScrollStrategies
 *
 * @description
 * Runs a floating component's configured scroll strategy (close,
 * reposition, block, …) in its own disposable effect scope, re-armed
 * whenever the component becomes active.
 * Independent from `useScroll` / `useScrolling` — no shared state or
 * call dependency.
 ********************************************************/
export function useScrollStrategies (
    props: IScrollStrategyProps,
    data: IScrollStrategyData
) {
    if (!IN_BROWSER) return

    let scope: EffectScope | undefined
    watchEffect(async () => {
        if (scope) {
            scope.stop()
        }

        // `root` is read here so a strategy set up before it was rendered (open on mount) runs once it is.
        if (!(data.isActive.value && data.root.value && props.scrollStrategy)) return

        // Own handle: `scope` may already belong to a later run after the await.
        const current = scope = effectScope()
        await nextTick()

        if (!current.active) return

        // Inside the scope, or the strategy's `onScopeDispose` never runs (nothing unlocked, #2052).
        current.run(() => {
            if (typeof props.scrollStrategy === 'function') {
                props.scrollStrategy(data, props, current)
            } else {
                SCROLL_STRATEGIES[props.scrollStrategy!]?.(data, props, current)
            }
        })
    })

    onScopeDispose(() => {
        scope?.stop()
    })
}

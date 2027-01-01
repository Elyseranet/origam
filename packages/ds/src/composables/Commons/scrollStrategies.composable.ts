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
 *
 * @description
 * #2052 — `data.root` is read synchronously, so a strategy set up before the
 * root was rendered (open on mount) runs once it is. Each run keeps its own
 * scope handle across the `await` and runs the strategy inside it, or its
 * `onScopeDispose` never fires and nothing is released.
 *
 * @param props Scroll strategy props of the floating component.
 * @param data Active state and elements the strategy works on.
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

        if (!(data.isActive.value && data.root.value && props.scrollStrategy)) return

        const current = scope = effectScope()
        await nextTick()

        if (!current.active) return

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

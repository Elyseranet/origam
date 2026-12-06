import type { TMode } from 'origam/types'
import type { IPropRowSlotScope } from './playground-inspector.interface'
import type { IComponentRegistry } from '../Registry/component-registry.interface'
import type { IPlaygroundScene } from '../Scene/playground-scene.interface'

/*********************************************************
 * IPlaygroundProps
 *
 * @description
 * The embeddable component's public contract. `theme` / `mode` are the
 * whole of the theming surface this lot exposes — see the package README:
 * "the playground does not know the 8 themes. It receives a theme." Both
 * forward straight to `<origam-theme-provider>`, so `'auto'` means "inherit
 * whatever the host's own ancestor already set", never "light" by default.
 ********************************************************/
export interface IPlaygroundProps {
    /** The scene to render — every root, with its `children` (lot D). */
    scene: IPlaygroundScene
    /** The catalogue + lazy loaders this playground instance reads from. */
    registry: IComponentRegistry
    /** Forwarded to `<origam-theme-provider>`. Defaults to `'auto'`. */
    theme?: string
    /** Forwarded to `<origam-theme-provider>`. Defaults to `'auto'`. */
    mode?: TMode
    /**
     * The playground is EMBEDDED in a host page (e.g. a component page of
     * `packages/marketing`), not the page itself. Defaults to `false`: the
     * standalone playground does not change.
     *
     * When `true`:
     *  - the "Playground / origam · N components" header is removed — the
     *    host page already names what is shown;
     *  - SINGLE-COMPONENT MODE applies whenever the scene holds exactly one
     *    root with no child (`isSingleComponentScene`): the Scene panel and
     *    the Catalog button are hidden. A scene with children (a BtnGroup and
     *    its buttons, a DataTable and its action cell) keeps its Scene panel.
     *
     * Derived from the scene's shape only — no component name is interpreted.
     * (#1173)
     */
    embedded?: boolean
    /**
     * The language of the playground's own chrome — any BCP 47 string, narrowed
     * to a shipped dictionary (`en`, `fr`), English otherwise. A host passes its
     * active locale; omitted, the playground stays in English. (#1702)
     */
    locale?: string
}

/*********************************************************
 * IPlaygroundEmits
 *
 * @description
 * `select` fires whenever the selected instance changes — a host (e.g.
 * `packages/marketing` syncing its route) listens for it rather than
 * polling `scene.selectedInstanceId`. `update:scene` is the `useVModel`
 * channel for the scene prop itself.
 ********************************************************/
export interface IPlaygroundEmits {
    (e: 'select', instanceId: string | null): void
    (e: 'update:scene', scene: IPlaygroundScene): void
}

/*********************************************************
 * IPlaygroundSlots
 *
 * @description
 * The 4 extension points lot 2 commits to as public API, even though three
 * render nothing by default. Adding a 5th later is cheap; removing one of
 * these four once a host depends on it is a breaking change.
 ********************************************************/
export interface IPlaygroundSlots {
    /** Extra controls in the top bar, after the built-in ones. */
    toolbar?: () => unknown
    /** Wraps the preview stage — a host can frame or annotate it. */
    'preview-surround'?: () => unknown
    /** Extra panels in the inspector, below the prop groups. */
    'inspector-panels'?: () => unknown
    /**
     * Overrides how ONE prop row renders. Scoped: `IPropRowSlotScope` —
     * `{ row, values, setProp, resetProp }`, so an override still edits.
     */
    'prop-row'?: (scope: IPropRowSlotScope) => unknown
}

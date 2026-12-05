import type { Component } from 'vue'

/*********************************************************
 * IBenchContext (#1727)
 *
 * @description
 * What the bench host provides to the scene tree. Its presence is what turns
 * on the bench-only vocabulary (`html:<tag>`, `test:<Name>`, the readiness
 * marker); the public playground never provides it.
 ********************************************************/
export interface IBenchContext {
    /** Test components by name, WITHOUT the `test:` prefix. */
    fixtures: Record<string, Component>
    /**
     * `?bench=quiet`: no emit listener is attached to any instance. Some components read
     * `attrs.onClick` to decide what they are (`OrigamListItem` becomes a link and a
     * `role=option`), so the emit log — which listens to every declared emit — measures a
     * different component than a Histoire story that binds no handler. A11y and
     * structure assertions open the bench quiet; event assertions open it normally.
     */
    quiet?: boolean
}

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
}

import type { Component } from 'vue'
import type { TExternalSceneResult } from '../../types/Commons/external-scene.type'
import type { IComponentDefinition } from '../Catalog/component-definition.interface'

/*********************************************************
 * IHostAppProps
 *
 * @description
 * What `host/main.ts` resolved from the URL before mounting (#1441): the
 * scene (or error) a driver asked for, and the catalogue definitions that
 * scene needs on top of the demo seed.
 ********************************************************/
export interface IHostAppProps {
    external: TExternalSceneResult
    extraDefinitions: IComponentDefinition[]
    /** `?bench=1` (#1727): render the scene alone, no playground chrome. */
    bench?: boolean
    /** `?bench=quiet` (#1727): the bench without emit listeners — see `IBenchContext.quiet`. */
    benchQuiet?: boolean
    /** Test components of the bench (#1727); empty unless the host was built with `--mode bench`. */
    fixtures?: Record<string, Component>
}

/** A bench event-log entry: the emitting instance, the emit name and its arguments as JSON (what Histoire's Events panel printed). */
export interface IBenchEvent {
    instanceId: string
    name: string
    payload: string
}

/** `window.__origamBench` — props changed after mount reach the SAME component instance (no remount). */
export interface IBenchHook {
    /** Merges `patch` into the instance's props; a key set to `undefined` is removed. */
    setProps: (instanceId: string, patch: Record<string, unknown>) => void
}

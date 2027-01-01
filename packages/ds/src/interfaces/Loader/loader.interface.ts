import type { ILoaderProps } from '../Commons/loader.interface'

/*********************************************************
 * ILoaderSlots
 *
 * @description
 * Slots of `<OrigamLoader>`: the loading indicator and the loaded content.
 *
 * @remarks
 * Kept here, not in `Commons/loader.interface.ts`: `ILoaderProps` is shared
 * by many components, this slot surface has a single consumer.
 ********************************************************/
export interface ILoaderSlots {
    /*****************************************************
     * loader
     *
     * @description
     * Replaces the spinner shown while loading.
     ****************************************************/
    loader?: () => any
    /*****************************************************
     * default
     *
     * @description
     * Content shown when not loading.
     ****************************************************/
    default?: () => any
}

/*********************************************************
 * ILoaderComponentProps
 *
 * @description
 * Props of `<OrigamLoader>`: the shared loading props plus `fullscreen`.
 *
 * @remarks
 * `fullscreen` does not belong on the shared `ILoaderProps`: the loading
 * state of other components is inline, never full viewport.
 ********************************************************/
export interface ILoaderComponentProps extends ILoaderProps {
    /*****************************************************
     * fullscreen
     *
     * @description
     * Makes the loader cover the whole viewport.
     ****************************************************/
    fullscreen?: boolean
}

/*********************************************************
 * ILoaderEmits
 *
 * @description
 * Emits fired by `<OrigamLoader>` — none. Toggles between the
 * `#loader` and `#default` slot purely from the `loading` prop.
 ********************************************************/
export interface ILoaderEmits {}

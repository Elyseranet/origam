/*********************************************************
 * TObserveHandler
 *
 * @description
 * Callback of the intersection observer: visibility, entries and observer.
 ********************************************************/
export type TObserveHandler = (
    isIntersecting: boolean,
    entries: Array<IntersectionObserverEntry>,
    observer: IntersectionObserver
) => void

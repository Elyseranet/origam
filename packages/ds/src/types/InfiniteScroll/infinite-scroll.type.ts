import OrigamInfiniteScroll from '../../components/InfiniteScroll/OrigamInfiniteScroll.vue'
import { INFINITE_SCROLL_MODE, INFINITE_SCROLL_SIDE, INFINITE_SCROLL_STATUS } from '../../enums/InfiniteScroll/infinite-scroll.enum'

export type TInfiniteScrollSide = `${INFINITE_SCROLL_SIDE}`

/*********************************************************
 * TInfiniteScrollMode
 *
 * @description
 * How more content is loaded: `intersect` on scroll or `manual` with a button.
 ********************************************************/
export type TInfiniteScrollMode = `${INFINITE_SCROLL_MODE}`

/*********************************************************
 * TInfiniteScrollStatus
 *
 * @description
 * Loading status of one end of the infinite scroll: ok, empty, loading or
 * error.
 ********************************************************/
export type TInfiniteScrollStatus = `${INFINITE_SCROLL_STATUS}`

/*********************************************************
 * TOrigamInfiniteScroll
 *
 * @description
 * Instance type of `<OrigamInfiniteScroll>`, for typing a template ref.
 ********************************************************/
export type TOrigamInfiniteScroll = InstanceType<typeof OrigamInfiniteScroll>

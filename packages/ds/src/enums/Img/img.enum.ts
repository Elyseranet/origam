export enum CROSS_ORIGIN {
    /** Sends a CORS request without credentials (cookies, certificates). */
    ANONYMOUS = 'anonymous',
    /** Sends a CORS request including credentials (cookies, client certificates). */
    USE_CREDENTIALS = 'use-credentials'
}

export enum REFERRER_POLICY {
    /** No Referer header is sent with requests. */
    NO_REFERRER = 'no-referrer',
    /** Full URL sent to same-security-level origins; no Referer on downgrade (HTTPS → HTTP). */
    NO_REFERRER_WHEN_DOWNGRADE = 'no-referrer-when-downgrade',
    /** Only the origin (scheme + host + port) is sent, never the path or query string. */
    ORIGIN = 'origin',
    /** Full URL for same-origin requests; only the origin for cross-origin requests. */
    ORIGIN_WHEN_CROSS_ORIGIN = 'origin-when-cross-origin',
    /** Full URL sent only to same-origin destinations; no Referer header cross-origin. */
    SAME_ORIGIN = 'same-origin',
    /** Origin sent when same security level; no Referer on downgrade. */
    STRICT_ORIGIN = 'strict-origin',
    /** Full URL for same-origin; origin only cross-origin; nothing on downgrade. Browser default. */
    STRICT_ORIGIN_WHEN_CROSS_ORIGIN = 'strict-origin-when-cross-origin',
    /** Full URL always sent — leaks path and query string even cross-origin. Use with care. */
    UNSAFE_URL = 'unsafe-url'
}

export enum IMG_STATE {
    /** Image has not yet started loading. */
    IDLE = 'idle',
    /** Image is currently being fetched. */
    LOADING = 'loading',
    /** Image loaded successfully. */
    LOADED = 'loaded',
    /** Image failed to load. */
    ERROR = 'error'
}

/*********************************************************
 * FETCH_PRIORITY
 *
 * @description
 * Values of the native `fetchpriority` attribute of an image: high, low or
 * auto.
 ********************************************************/
export enum FETCH_PRIORITY {
    /** Fetched with a high priority. */
    HIGH = 'high',
    /** Fetched with a low priority. */
    LOW = 'low',
    /** The browser decides. */
    AUTO = 'auto'
}

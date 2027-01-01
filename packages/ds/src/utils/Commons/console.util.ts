import { warn } from 'vue'

/**
 * Console warn.
 *
 * @param message …
 */
export function consoleWarn (message: string): void {
    warn(`Origam: ${message}`)
}

/**
 * Console error.
 *
 * @param message …
 */
export function consoleError (message: string): void {
    warn(`Origam error: ${message}`)
}

/*********************************************************
 * warnAsyncRejection
 *
 * @description
 * Logs the rejection of a fire-and-forget promise as a development
 * warning; autoplay blocks and interrupted playback stay silent.
 *
 * @param context Where the promise came from.
 * @param err Rejection reason.
 * @returns Nothing; logs the warning.
 ********************************************************/
export function warnAsyncRejection (context: string, err: unknown): void {
    const name = err instanceof Error ? err.name : ''

    if (name === 'NotAllowedError' || name === 'AbortError') return

    consoleWarn(`${context}: unhandled async error — ${err instanceof Error ? err.message : String(err)}`)
}

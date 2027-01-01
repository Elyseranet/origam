import {
    getCurrentScope,
    onScopeDispose,
    ref,
    type Ref
} from 'vue'

import { CLIPBOARD_DEFAULT_FEEDBACK_DURATION_MS as DEFAULT_FEEDBACK_DURATION_MS } from '../../consts/Clipboard/clipboard.const'

import type { IUseClipboardOptions } from '../../interfaces/Clipboard/clipboard.interface'

/*********************************************************
 * writeToClipboard
 *
 * @description
 * Uses `navigator.clipboard.writeText`, and falls back to a hidden textarea
 * with `document.execCommand('copy')` where the modern API is blocked: older
 * Safari, embedded WebViews, pages without HTTPS.
 *
 * @description
 * Returns `true` on success and `false` on failure. Never throws.
 ********************************************************/
async function writeToClipboard (text: string): Promise<boolean> {
    if (typeof navigator === 'undefined' || typeof document === 'undefined') {
        return false
    }

    if (navigator.clipboard?.writeText) {
        try {
            await navigator.clipboard.writeText(text)
            return true
        } catch {
            /*********************************************************
             * Modern API refused
             *
             * @description
             * Safari can reject it even in a secure context, when the call
             * does not come from a user gesture. The `execCommand` path below
             * takes over.
             ********************************************************/
        }
    }

    try {
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        textarea.style.pointerEvents = 'none'
        document.body.appendChild(textarea)
        textarea.select()
        const ok = document.execCommand('copy')
        document.body.removeChild(textarea)
        return ok
    } catch {
        return false
    }
}

/**
 * Headless clipboard composable. Wraps the modern Clipboard API + a
 * legacy execCommand fallback and exposes a self-resetting `copied`
 * flag so consumers don't have to wire the timeout themselves.
 *
 * @example
 * ```ts
 * const { copy, copied, error, isSupported } = useClipboard({ feedbackDuration: 2000 })
 *
 * await copy('hello world')
 * // copied.value === true for 2000ms, then auto-resets to false
 * ```
 *
 * @example Copy with automatic feedback
 * ```vue
 * <script setup lang="ts">
 * import { useClipboard } from 'origam/composables'
 *
 * const { copy, copied, error } = useClipboard({ feedbackDuration: 2000 })
 * </script>
 *
 * <template>
 *   <button @click="copy('Hello, world!')">
 *     {{ copied ? 'Copied!' : 'Copy' }}
 *   </button>
 *   <p v-if="error">Failed: {{ error.message }}</p>
 * </template>
 * ```
 *
 * @example Check API support before copying
 * ```vue
 * <script setup lang="ts">
 * import { useClipboard } from 'origam/composables'
 *
 * const { copy, isSupported } = useClipboard()
 *
 * async function handleCopy() {
 *   if (!isSupported.value) {
 *     console.warn('Clipboard API not available — using fallback')
 *   }
 *   const ok = await copy('npm install origam')
 *   if (!ok) console.error('Copy failed')
 * }
 * </script>
 * ```
 */
export function useClipboard (options: IUseClipboardOptions = {}) {
    const feedbackDuration = options.feedbackDuration ?? DEFAULT_FEEDBACK_DURATION_MS

    const copied: Ref<boolean> = ref(false)
    const error: Ref<Error | null> = ref(null)
    const isSupported: Ref<boolean> = ref(
        typeof navigator !== 'undefined' && Boolean(navigator.clipboard?.writeText)
    )

    let resetTimer: ReturnType<typeof setTimeout> | null = null

    const clearTimer = () => {
        if (resetTimer !== null) {
            clearTimeout(resetTimer)
            resetTimer = null
        }
    }

    const copy = async (text: string): Promise<boolean> => {
        clearTimer()
        error.value = null

        try {
            const ok = await writeToClipboard(text)
            if (!ok) {
                error.value = new Error('Clipboard write failed: the platform did not accept the request.')
                copied.value = false
                return false
            }
            copied.value = true
            resetTimer = setTimeout(() => {
                copied.value = false
                resetTimer = null
            }, feedbackDuration)
            return true
        } catch (err) {
            error.value = err instanceof Error ? err : new Error(String(err))
            copied.value = false
            return false
        }
    }

    if (getCurrentScope()) {
        onScopeDispose(clearTimer)
    }

    return {
        copy,
        copied,
        error,
        isSupported
    }
}

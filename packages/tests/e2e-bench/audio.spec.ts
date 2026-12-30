import { expect, test, type Locator, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * <OrigamAudio> — runtime probes for the Stemtracks-style audio shell built directly from the
 * atomic media sub-components (OrigamMediaPlayBtn, OrigamMediaVolumeControl, OrigamMediaTimeLabel,
 * OrigamMediaCastBtn, OrigamMediaConfigMenu) and two OrigamSliderField scrubbers
 * (`type="audio"` for the waveform, `type="timer"` for the inline transport scrubber).
 *
 * Caveats — Chromium's autoplay policy blocks `audio.play()` without a prior user gesture in
 * headless mode. The specs click the play button to satisfy the gesture requirement before
 * asserting state transitions. The cast (Remote Playback) probe only checks that the button is
 * hidden when `allowRemotePlayback` is false, which is the headless default.
 *
 * data-cy mapping: `OrigamAudio.vue` sets a static `data-cy="origam-audio"` on its OWN root
 * element, and each scene mounts exactly one `<origam-audio>`, so `[data-cy="origam-audio"]` is an
 * unambiguous anchor. Transport buttons live inside <OrigamMediaController>, which emits its own
 * data-cy values (origam-media-controller-*). OrigamAudio passes `data-cy="origam-audio-controls"`
 * onto the MediaController root div (Vue 3 fallthrough attributes REPLACE a component root's static
 * data-cy), so that root is reachable via `[data-cy="origam-audio-controls"]`, NOT
 * `[data-cy="origam-media-controller"]`; children keep their own static data-cy.
 *
 * Migrated from `e2e/audio.spec.ts` (#1727, L7b): one scene per Variant (props copied from the
 * story, `html:div` for its `.story-shell`), the `Controls` / `Variant` / `Cover Position` HstSelects,
 * the `Downloadable` HstCheckbox and the Title / Artist / Album / Cover HstTexts become `setProps`,
 * the scoped `#controls` / `#playlist` slots live in the `test:AudioSlots` fixture.
 */
const SOUND_HELIX_TRACK = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
const PICSUM_COVER = 'https://picsum.photos/seed/origam-audio/256/256'
const SHELL = 'display: flex; flex-direction: column; gap: 16px; padding: 16px; max-width: 720px'
const AUDIO_STYLE = 'width: 100%; max-width: 640px'

const DEMO_PLAYLIST = [
    { id: 'sh-1', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', title: 'Daydream', artist: 'SoundHelix', album: 'Examples', cover: 'https://picsum.photos/seed/audio-1/96', duration: 372 },
    { id: 'sh-2', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', title: 'Liftoff', artist: 'SoundHelix', album: 'Examples', cover: 'https://picsum.photos/seed/audio-2/96', duration: 422 },
    { id: 'sh-3', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', title: 'Submerged', artist: 'SoundHelix', album: 'Examples', cover: 'https://picsum.photos/seed/audio-3/96', duration: 366 },
    { id: 'sh-4', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', title: 'Pixel Drift', artist: 'SoundHelix', album: 'Examples', cover: 'https://picsum.photos/seed/audio-4/96', duration: 313 }
]

const audio = (props: Record<string, unknown>, extra: Record<string, unknown> = {}) =>
    instance('html:div', { style: SHELL }, {
        id: 'shell',
        children: { default: [instance('OrigamAudio', { style: AUDIO_STYLE, ...props }, { id: 'audio', ...extra })] }
    })

const TRACK = { src: SOUND_HELIX_TRACK, title: 'Daydream', artist: 'Origam DS Cast', album: 'Season 3', cover: PICSUM_COVER }

const DEFAULT_PROPS = {
    ...TRACK, layout: 'expanded', coverPosition: 'left', controls: 'custom', preload: 'metadata', playbackRate: 1, loopMode: 'none',
    waveform: true, autoplay: false, muted: false, loop: false, shuffle: false, downloadable: false, allowRemotePlayback: false
}

const DESIGN_PROPS = { ...TRACK, layout: 'expanded', coverPosition: 'left', waveform: true }

const FUNCTIONAL_PROPS = {
    ...TRACK, controls: 'custom', preload: 'metadata', playbackRate: 1, loopMode: 'none', autoplay: false, muted: false, loop: false,
    shuffle: false, playlist: DEMO_PLAYLIST, downloadable: false, allowRemotePlayback: false
}

const hostOf = (page: Page) => page.locator('[data-cy="origam-audio"]').first()

const open = async (page: Page, scene: ReturnType<typeof audio>): Promise<Locator> => {
    await openBench(page, scene)
    const host = hostOf(page)
    await expect(host).toBeVisible()
    return host
}

test.describe('OrigamAudio — Default playground', () => {
    test('mounts the <audio> element and the transport <nav>', async ({ page }) => {
        const host = await open(page, audio(DEFAULT_PROPS))

        // <audio> is in the DOM but display:none when controls="custom" — evaluate works on hidden elements.
        const el = host.locator('[data-cy="origam-audio-el"]').first()
        await expect(el).toBeAttached()
        expect(await el.evaluate((node) => node.tagName)).toBe('AUDIO')

        // The transport nav is inside <OrigamMediaController>; the `<nav>` carries the
        // origam-media-controller__buttons-row class.
        const controller = host.locator('[data-cy="origam-audio-controls"]').first()
        await expect(controller).toBeVisible()
        const nav = controller.locator('nav.origam-media-controller__buttons-row').first()
        await expect(nav).toBeVisible()
        expect(await nav.evaluate((node) => node.tagName)).toBe('NAV')
    })

    test('uses the semantic <article> root + <figure> cover + <header> metadata', async ({ page }) => {
        const host = await open(page, audio(DEFAULT_PROPS))

        expect(await host.evaluate((node) => node.tagName)).toBe('ARTICLE')
        const cover = host.locator('[data-cy="origam-audio-cover-figure"]').first()
        await expect(cover).toBeVisible()
        expect(await cover.evaluate((node) => node.tagName)).toBe('FIGURE')
        const meta = host.locator('[data-cy="origam-audio-metadata"]').first()
        await expect(meta).toBeVisible()
        expect(await meta.evaluate((node) => node.tagName)).toBe('HEADER')
    })

    test('renders title, artist, and cover when provided', async ({ page }) => {
        const host = await open(page, audio(DEFAULT_PROPS))

        await expect(host.locator('[data-cy="origam-audio-title"]').first()).toBeVisible()
        await expect(host.locator('[data-cy="origam-audio-artist"]').first()).toBeVisible()
        await expect(host.locator('[data-cy="origam-audio-cover"]').first()).toBeVisible()
    })

    test('hides the metadata strip in the bare single-track Variant', async ({ page }) => {
        // "Functional" is the WRONG Variant for this: it hardcodes `:playlist="DEMO_PLAYLIST"`, and
        // OrigamAudio's `hasMetadata` falls back to the active playlist track's own title/artist, so
        // clearing the top-level fields there has no effect. "Default" has the same Content fields AND
        // binds no playlist at all, so clearing them there reproduces the real "no metadata" state.
        const host = await open(page, audio(DEFAULT_PROPS))
        await expect(host.locator('[data-cy="origam-audio-metadata"]')).toHaveCount(1)

        await setProps(page, 'audio', { title: '', artist: '', album: '', cover: '' })

        await expect(host.locator('[data-cy="origam-audio-metadata"]')).toHaveCount(0)
    })
})

test.describe('OrigamAudio — play / pause toggle', () => {
    test('play button has a dynamic aria-label that flips on toggle', async ({ page }) => {
        await open(page, audio(DEFAULT_PROPS))

        // Play button is inside OrigamMediaController
        const playBtn = page.locator('[data-cy="origam-media-controller-play"]').first()
        await expect(playBtn).toBeVisible()
        await expect(playBtn).toHaveAttribute('aria-label', /play/i)

        await playBtn.click()
        await expect(playBtn).toHaveAttribute('aria-label', /pause/i)

        await playBtn.click()
        await expect(playBtn).toHaveAttribute('aria-label', /play/i)
    })
})

test.describe('OrigamAudio — playback rate via cog menu', () => {
    test('picking 2× from the config menu updates the audio element playbackRate', async ({ page }) => {
        // ⛔ REAL BUG — FIXED (packages/ds/src/components/Menu/OrigamMenu.vue). Clicking the
        // "Playback speed" row (a `children`-bearing item rendered as a nested `<origam-menu
        // open-on-click>`) used to close the ENTIRE menu tree instead of opening the nested rate
        // submenu: `OrigamMenu.vue`'s `hasChilds(item)` hardcoded `item?.items`, ignoring
        // `props.itemChildren`, while `OrigamMediaController`'s `configMenuItems` nests its rate
        // options under `children`. Fix: `OrigamMenu` defaults `itemChildren: 'children'` and
        // resolves a row's children through `getPropertyFromItem(item, props.itemChildren)`.
        const host = await open(page, audio(DEFAULT_PROPS))
        const el = host.locator('[data-cy="origam-audio-el"]').first()
        await expect(el).toBeAttached()

        const cog = page.locator('[data-cy="origam-media-controller-config-btn"]').first()
        await expect(cog).toBeVisible()
        await cog.click()

        // Speed submenu row — located by text (no data-cy on menu items). OrigamMenu teleports its
        // overlay into the document body. The i18n fallback label is 'Playback speed'.
        const openSpeed = page.getByText('Playback speed', { exact: true }).first()
        await expect(openSpeed).toBeVisible()
        await openSpeed.click()

        // Rate 2× is formatted as `${rate}×` → '2×'
        const twoX = page.getByText('2×', { exact: true }).first()
        await expect(twoX).toBeVisible()
        await twoX.click()

        await expect.poll(() => el.evaluate((node) => (node as HTMLAudioElement).playbackRate)).toBe(2)
    })
})

test.describe('OrigamAudio — controls=native', () => {
    test('the <audio> carries the native controls attribute and the transport is NOT mounted', async ({ page }) => {
        // Controls defaults to 'custom' on `Functional`: flip it to 'native'.
        const host = await open(page, audio(FUNCTIONAL_PROPS))
        await setProps(page, 'audio', { controls: 'native' })

        // In native mode the <audio> element is display:block (not hidden); controls=true is set.
        const el = host.locator('[data-cy="origam-audio-el"]').first()
        await expect(el).toBeAttached()
        await expect.poll(() => el.evaluate((node) => (node as HTMLAudioElement).controls)).toBe(true)

        // When controls=native, <OrigamMediaController> (v-if="isCustomControls") is NOT rendered.
        await expect(host.locator('[data-cy="origam-audio-controls"]')).toHaveCount(0)
    })
})

test.describe('OrigamAudio — Slots - controls (#378)', () => {
    // Regression for #378 — `IAudioSlots.controls` was declared and documented ("Override the entire
    // controls, replaces the default `<OrigamMediaController>`") but `<slot name="controls">` was absent
    // from the template: Vue silently drops content passed to an undeclared slot.
    test('replaces the default <OrigamMediaController> with the custom slot content', async ({ page }) => {
        await openBench(page, instance('test:AudioSlots', { filled: 'controls' }, { id: 'slots' }))
        await expect(hostOf(page)).toBeVisible()

        await expect(hostOf(page).locator('[data-cy="origam-audio-controls"]')).toHaveCount(0)

        const customButton = page.locator('.story-slot-controls button')
        await expect(customButton).toBeVisible()
        await expect(customButton).toHaveText('Play')
    })

    test('the slot receives live playing state + methods (button toggles Play ⇄ Pause)', async ({ page }) => {
        await openBench(page, instance('test:AudioSlots', { filled: 'controls' }, { id: 'slots' }))
        await expect(hostOf(page)).toBeVisible()

        const customButton = page.locator('.story-slot-controls button')
        await expect(customButton).toHaveText('Play')

        await customButton.click()
        await expect(customButton).toHaveText('Pause')

        await customButton.click()
        await expect(customButton).toHaveText('Play')
    })
})

test.describe('OrigamAudio — downloadable', () => {
    test('the Download row appears in the cog menu when downloadable is true', async ({ page }) => {
        await open(page, audio(FUNCTIONAL_PROPS))
        await setProps(page, 'audio', { downloadable: true })

        const cog = page.locator('[data-cy="origam-media-controller-config-btn"]').first()
        await expect(cog).toBeVisible()
        await cog.click()

        await expect(page.getByText('Download', { exact: true }).first()).toBeVisible()
    })
})

test.describe('OrigamAudio — Remote Playback availability gate (headless caveat)', () => {
    test('cast button stays hidden in headless mode when allowRemotePlayback is false', async ({ page }) => {
        await open(page, audio(DEFAULT_PROPS))

        await expect(page.locator('[data-cy="origam-media-controller-cast"]')).toHaveCount(0)
    })
})

test.describe('OrigamAudio — layout routing', () => {
    test('expanded layout renders the waveform mini scrubber', async ({ page }) => {
        const host = await open(page, audio(DESIGN_PROPS))

        await expect(host.locator('[data-cy="origam-audio-waveform-slider"]')).toBeVisible()
    })

    test('compact layout hides the waveform mini scrubber', async ({ page }) => {
        test.fail(true, 'DS BUG: compact layout does NOT hide the waveform slider — OrigamAudio injects the OrigamSliderField unconditionally into the #waveform slot of OrigamMediaController regardless of isCompactLayout. In compact mode the slider switches to type="timer" but stays in the DOM (data-cy="origam-audio-waveform-slider" toHaveCount(1), not 0). Fix: add v-if="!isCompactLayout" on the OrigamSliderField inside the #waveform slot in OrigamAudio.vue.')

        const host = await open(page, audio(DESIGN_PROPS))
        await setProps(page, 'audio', { layout: 'compact' })

        await expect(host.locator('[data-cy="origam-audio-waveform-slider"]')).toHaveCount(0)
    })

    test('layout=compact shrinks the cover to 48px and swaps the waveform for the timer rail', async ({ page }) => {
        const host = await open(page, audio(DESIGN_PROPS))
        const slider = host.locator('.origam-slider-field[data-type]').first()

        await expect(slider).toHaveAttribute('data-type', 'audio')
        await expect(host).toHaveClass(/origam-audio--expanded/)
        await expect(host.locator('.origam-audio__cover').first()).toHaveCSS('width', '96px')

        await setProps(page, 'audio', { layout: 'compact' })

        await expect(slider).toHaveAttribute('data-type', 'timer')
        await expect(host).toHaveClass(/origam-audio--compact/)
        await expect(host.locator('.origam-audio__cover').first()).toHaveCSS('width', '48px')
    })

    test('cover-position=right swaps the grid columns', async ({ page }) => {
        const host = await open(page, audio(DESIGN_PROPS))
        await setProps(page, 'audio', { coverPosition: 'right' })

        await expect.poll(() => host.evaluate((node) => Array.from(node.classList))).toContain('origam-audio--cover-right')
    })
})

test.describe('OrigamAudio — transport navigation', () => {
    test('previous and next buttons are mounted with translated aria-labels', async ({ page }) => {
        await open(page, audio(FUNCTIONAL_PROPS))

        const previous = page.locator('[data-cy="origam-media-controller-previous"]').first()
        const next = page.locator('[data-cy="origam-media-controller-next"]').first()
        await expect(previous).toBeVisible()
        await expect(next).toBeVisible()
        await expect(previous).toHaveAttribute('aria-label', /previous/i)
        await expect(next).toHaveAttribute('aria-label', /next/i)
    })
})

test.describe('OrigamAudio — scrubber drag fluidity', () => {
    /**
     * Drag-fluidity probe — synthesise N pointer events on the scrubber via JS. The SliderField
     * rewrite (Phase 2) targets ≤ 50 ms/event end-to-end; audio reuses the same component so the
     * budget transfers. We measure the wall-clock spread across 30 synthetic pointermove events on
     * the scrubber's native <input type="range">. Browser engines coalesce pointermoves to ≤ 1 per
     * frame (~16ms), so the realistic floor sits around 16 ms/event; the ceiling stays at 50 ms to
     * absorb headless variance.
     */
    const perEvent = (slider: Locator) => slider.evaluate((node) => {
        const input = node.querySelector('input[type="range"]') as HTMLInputElement | null
        if (!input) return Number.NaN
        const rect = input.getBoundingClientRect()
        const startX = rect.left + 4
        const endX = rect.right - 4
        const y = rect.top + rect.height / 2
        const count = 30
        const start = performance.now()
        for (let i = 0; i < count; i++) {
            const x = startX + ((endX - startX) * i) / (count - 1)
            input.dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y, bubbles: true, cancelable: true, pointerType: 'mouse' }))
            input.dispatchEvent(new Event('input', { bubbles: true }))
        }

        return (performance.now() - start) / count
    })

    test('the inline timer scrubber sustains ≤ 50 ms/event under sustained drag', async ({ page }) => {
        await open(page, audio(DESIGN_PROPS))
        await setProps(page, 'audio', { layout: 'compact' })

        const scrubber = page.locator('[data-cy="origam-audio-waveform-slider"]').first()
        await expect(scrubber).toBeVisible()

        const perMs = await perEvent(scrubber)

        console.log(`[probe] inline timer scrubber per-event: ${perMs.toFixed(2)} ms`)
        expect(Number.isFinite(perMs)).toBe(true)
        expect(perMs).toBeLessThanOrEqual(50)
    })

    test('the waveform mini scrubber sustains ≤ 50 ms/event under sustained drag', async ({ page }) => {
        await open(page, audio(DEFAULT_PROPS))

        const waveform = page.locator('[data-cy="origam-audio-waveform-slider"]').first()
        await expect(waveform).toBeVisible()

        const perMs = await perEvent(waveform)

        console.log(`[probe] waveform mini scrubber per-event: ${perMs.toFixed(2)} ms`)
        expect(Number.isFinite(perMs)).toBe(true)
        expect(perMs).toBeLessThanOrEqual(50)
    })
})

/**
 * #436 (C2) — the vinyl "label" discs were painted with a hardcoded `background: #0a0a0a`, twice:
 * once on `.origam-audio__cover::after` (main cover) and once on the playlist avatar's `::after`.
 * Neither was reachable by a theme, a `data-theme` swap, or a consumer override.
 *
 * ⛔ This CANNOT be asserted under Vitest/jsdom: `<style scoped>` is never injected into jsdom's
 * `document.head`, and `getComputedStyle` there does not resolve `var()`. A real browser is the only
 * valid verdict, hence this spec.
 *
 * The mutation AND the measurement happen inside a SINGLE `evaluate` — splitting them lets Vue
 * re-patch the element between the two steps (the broken `alert.spec.ts` pattern; working shape:
 * switch-density.spec.ts).
 */
test.describe('OrigamAudio — vinyl label disc is token-driven (#436, C2)', () => {
    test('the cover label disc reads --origam-audio__cover-label---background-color', async ({ page }) => {
        const host = await open(page, audio(DEFAULT_PROPS))

        const cover = host.locator('[data-cy="origam-audio-cover-figure"]').first()
        await expect(cover).toBeVisible()

        const measured = await cover.evaluate((node) => {
            const el = node as HTMLElement
            const before = getComputedStyle(el, '::after').backgroundColor
            el.style.setProperty('--origam-audio__cover-label---background-color', 'rgb(0, 128, 255)')
            const after = getComputedStyle(el, '::after').backgroundColor

            return { before, after }
        })

        expect(measured.before).toBe('rgb(10, 10, 10)')
        expect(measured.after).toBe('rgb(0, 128, 255)')
    })

    test('the playlist avatar label disc reads the same token', async ({ page }) => {
        // `Events - track-change`: a playlist and nothing else
        await open(page, audio({ playlist: DEMO_PLAYLIST }))

        const item = page.locator('[data-cy="origam-audio-playlist-item-0"]').first()
        await expect(item).toBeVisible()

        const measured = await item.evaluate((node) => {
            const avatar = (node as HTMLElement).querySelector('.origam-avatar') as HTMLElement | null
            if (!avatar) return { before: 'no-avatar', after: 'no-avatar' }

            const before = getComputedStyle(avatar, '::after').backgroundColor
            avatar.style.setProperty('--origam-audio__cover-label---background-color', 'rgb(0, 128, 255)')
            const after = getComputedStyle(avatar, '::after').backgroundColor

            return { before, after }
        })

        expect(measured.before).toBe('rgb(10, 10, 10)')
        expect(measured.after).toBe('rgb(0, 128, 255)')
    })
})

/**
 * #436 — `update:loopMode` was the untouched twin of the `update:shuffle` defect fixed in 40c099b8:
 * `<origam-media-controller v-model:loop-mode>` swallowed the child's event into OrigamAudio's
 * internal ref, so a consumer's own `v-model:loopMode` / `@update:loopMode` never fired for a real
 * click on the loop button. The relay to the CONSUMER is asserted at the unit layer
 * (`OrigamAudio.spec.ts`).
 *
 * What a browser CAN prove, and what this spec asserts, is the half the unit test cannot: that the
 * value really travels from the real `<OrigamMediaController>` into OrigamAudio's own state. The
 * native `<audio loop>` attribute is driven by `audioLoopAttr`, which reads OrigamAudio's
 * `internalLoopMode` — NOT the controller's. Two clicks (off → all → one) must therefore set it.
 *
 * ⛔ Do not "simplify" this into asserting the loop button's own aria-label: `<OrigamMediaController>`
 * keeps its OWN `internalLoopMode` and cycles it locally, so the label walks off → all → one whether or
 * not OrigamAudio is listening at all. Verified by deleting the handler: the label assertions stayed
 * green, the `<audio loop>` assertion went red. That is the difference between a net and a decoration.
 */
test.describe('OrigamAudio — the loop mode reaches the <audio> element (#436)', () => {
    test('cycling the loop button to "one" sets the native loop attribute', async ({ page }) => {
        await open(page, audio({ src: SOUND_HELIX_TRACK, title: 'Daydream', artist: 'Origam DS Cast' }))

        const loop = page.locator('[data-cy="origam-media-controller-loop"]').first()
        await expect(loop).toBeVisible()

        const el = page.locator('[data-cy="origam-audio-el"]').first()
        const nativeLoop = () => el.evaluate(node => (node as HTMLAudioElement).loop)

        expect(await loop.getAttribute('aria-label')).toBe('Loop off')
        expect(await nativeLoop()).toBe(false)

        await loop.click()
        await expect(loop).toHaveAttribute('aria-label', 'Loop playlist')
        expect(await nativeLoop()).toBe(false)

        await loop.click()
        await expect(loop).toHaveAttribute('aria-label', 'Loop track')
        await expect.poll(nativeLoop).toBe(true)

        await loop.click()
        await expect(loop).toHaveAttribute('aria-label', 'Loop off')
        await expect.poll(nativeLoop).toBe(false)
    })
})

/**
 * `header` and `playlist` were declared on `IAudioSlots` and wired in the template, but had NO
 * Variant and NO row in the doc's Slots table — the mirror image of the #378 defect. These assert
 * each one actually replaces the default render rather than sitting next to it.
 */
test.describe('OrigamAudio — Slots - header / playlist', () => {
    test('#header replaces the whole cover + metadata strip', async ({ page }) => {
        const host = await open(page, audio({ src: SOUND_HELIX_TRACK, title: 'Daydream', artist: 'Origam DS Cast', cover: PICSUM_COVER }, {
            children: { header: [instance('html:div', { class: 'story-slot-badge' }, { id: 'badge', slotContent: 'Custom header slot — replaces cover + metadata' })] }
        }))

        await expect(host.locator('.story-slot-badge')).toBeVisible()
        await expect(host.locator('[data-cy="origam-audio-cover-figure"]')).toHaveCount(0)
        await expect(host.locator('[data-cy="origam-audio-metadata"]')).toHaveCount(0)
    })

    test('#playlist replaces the default list and its select() binding switches track', async ({ page }) => {
        await openBench(page, instance('test:AudioSlots', { filled: 'playlist' }, { id: 'slots' }))
        const host = hostOf(page)
        await expect(host).toBeVisible()

        const custom = host.locator('.story-slot-playlist')
        await expect(custom).toBeVisible()
        await expect(host.locator('[data-cy="origam-audio-playlist"]')).toHaveCount(0)

        const rows = custom.locator('button')
        await expect(rows.first()).toHaveAttribute('aria-current', 'true')

        const srcOf = () => host.locator('[data-cy="origam-audio-el"]').evaluate(node => (node as HTMLAudioElement).getAttribute('src'))
        const srcBefore = await srcOf()

        await rows.nth(1).click()

        await expect(rows.nth(1)).toHaveAttribute('aria-current', 'true')
        await expect(rows.first()).toHaveAttribute('aria-current', 'false')

        await expect.poll(srcOf).not.toBe(srcBefore)
    })
})

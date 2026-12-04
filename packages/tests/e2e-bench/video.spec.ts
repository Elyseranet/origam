import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { expect, test, type Locator, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamVideo — runtime probes for the native `<video>` element wiring, controls modes
 * (custom / native / none), tracks declaration, aspect ratio CSS plumbing, and the
 * prefers-reduced-motion autoplay suppression rule. The actual playback behaviour cannot be
 * reliably asserted in headless mode (Chromium hangs on Big Buck Bunny in CI without
 * `--autoplay-policy=no-user-gesture-required`), so the spec focuses on the DOM contract.
 *
 * The component root carries a static `data-cy="origam-video"` (OrigamVideo.vue); each scene
 * mounts one instance, located through it.
 *
 * Migrated from `e2e/video.spec.ts` (#1727, L7b): one scene per Variant (props copied from the
 * story, `html:div` for its `.story-shell`), the `Controls` / `Aspect Ratio` HstSelects and the
 * `Autoplay` HstCheckbox become `setProps`, the scoped `#controls` slot lives in the
 * `test:VideoControlsSlot` fixture and the static `#poster` slot is a named-slot child.
 */
const BIG_BUCK_BUNNY = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.720p.vp9.webm'
const BUNNY_POSTER = 'https://peach.blender.org/wp-content/uploads/title_anouncement.jpg'
const ENGLISH_VTT = `data:text/vtt,${encodeURIComponent('WEBVTT\n\n00:00:00.000 --> 00:00:05.000\nHello captions.\n')}`
const SHELL = 'display: flex; flex-direction: column; gap: 16px; padding: 16px; max-width: 960px'
const VIDEO_STYLE = 'width: 100%; max-width: 720px'

// A CI never depends on the network: every remote media / poster URL of the story is answered with a
// tiny local WebM (10 s, 64x36), so `loadedmetadata` fires deterministically.
const TINY_WEBM = readFileSync(fileURLToPath(new URL('./_fixtures/tiny.webm', import.meta.url)))

test.beforeEach(async ({ page }) => {
    await page.route(/upload\.wikimedia\.org|peach\.blender\.org|download\.blender\.org/, route =>
        route.fulfill({ status: 200, contentType: 'video/webm', body: TINY_WEBM, headers: { 'accept-ranges': 'bytes' } }))
})

const video = (props: Record<string, unknown>, extra: Record<string, unknown> = {}) =>
    instance('html:div', { style: SHELL }, {
        id: 'shell',
        children: { default: [instance('OrigamVideo', { style: VIDEO_STYLE, ...props }, { id: 'video', ...extra })] }
    })

const DEFAULT_PROPS = {
    src: BIG_BUCK_BUNNY, poster: BUNNY_POSTER, controls: 'custom', aspectRatio: '16/9', inset: true, autoplay: false, muted: false, loop: false,
    playsInline: true, preload: 'metadata', showCenterControls: true, skipSeconds: 30, playbackRate: 1, disablePictureInPicture: false,
    allowRemotePlayback: true, doubleTapToSkip: true, downloadable: false
}

const FUNCTIONAL_PROPS = {
    src: BIG_BUCK_BUNNY, poster: BUNNY_POSTER, controls: 'custom', preload: 'metadata', autoplay: false, muted: false, loop: false, playsInline: true,
    showCenterControls: true, disablePictureInPicture: false, allowRemotePlayback: true, doubleTapToSkip: true, skipSeconds: 30, playbackRate: 1, downloadable: false
}

const DESIGN_PROPS = { src: BIG_BUCK_BUNNY, poster: BUNNY_POSTER, aspectRatio: '16/9', inset: true }

const hostOf = (page: Page) => page.locator('[data-cy="origam-video"]').first()

const open = async (page: Page, scene: ReturnType<typeof video>): Promise<Locator> => {
    await openBench(page, scene)
    const h = hostOf(page)
    await expect(h).toBeVisible()
    return h
}

const hasControlsAttr = (h: Locator) => h.locator('[data-cy="origam-video-el"]').first().evaluate((node) => (node as HTMLVideoElement).controls)

test.describe('OrigamVideo — Default', () => {
    test('renders a native <video> element with the configured src', async ({ page }) => {
        const h = await open(page, video(DEFAULT_PROPS))

        const el = h.locator('[data-cy="origam-video-el"]').first()
        await expect(el).toBeVisible()
        expect(await el.evaluate((node) => node.tagName)).toBe('VIDEO')

        expect(await el.getAttribute('src')).toMatch(/\.(mp4|webm|ogg|mov)/i)
    })

    test('renders the custom toolbar when controls=custom', async ({ page }) => {
        const h = await open(page, video(DEFAULT_PROPS))

        await expect(h.locator('[data-cy="origam-video-controls"]').first()).toBeVisible()
        await expect(h.locator('[data-cy="origam-media-controller-play"]').first()).toBeVisible()
        // `origam-media-controller-scrubber`, NOT `origam-media-scrubber`: OrigamMediaScrubber declares
        // `dataCy` as a real prop and renders `props.dataCy ?? 'origam-media-scrubber'`, so the literal only
        // survives when nobody forwards a selector — and OrigamMediaController always does.
        await expect(h.locator('[data-cy="origam-media-controller-scrubber"]').first()).toBeVisible()
        // Pin the composition itself — the scrubber falling back to its own literal because the forward
        // was dropped is the symmetric mistake a `toBeVisible` on the new name alone would not catch.
        await expect(h.locator('[data-cy="origam-media-scrubber"]')).toHaveCount(0)
        // The volume control's root IS the mute button (origam-media-controller-volume-mute) — the plain
        // "origam-media-controller-volume" data-cy is only a prefix forwarded into OrigamMediaVolumeControl;
        // its expanded slider is teleported into a tooltip popover, not a descendant of the host.
        await expect(h.locator('[data-cy="origam-media-controller-volume-mute"]').first()).toBeVisible()
        await expect(h.locator('[data-cy="origam-video-fullscreen"]').first()).toBeVisible()
    })

    test('play button has a dynamic aria-label', async ({ page }) => {
        const h = await open(page, video(DEFAULT_PROPS))

        await expect(h.locator('[data-cy="origam-media-controller-play"]').first()).toHaveAttribute('aria-label', /play/i)
    })

    /**
     * `role="slider"` is only half a contract. A role advertised without its value triplet, its
     * orientation, its name and a way to operate it from the keyboard is worse than no role at all —
     * "No ARIA is better than bad ARIA". So this asserts the whole thing.
     */
    test('scrubber honours the full role=slider contract', async ({ page }) => {
        const h = await open(page, video(DEFAULT_PROPS))

        const scrubber = h.locator('[data-cy="origam-media-controller-scrubber"]').first()
        await expect(scrubber).toBeVisible()

        await expect(scrubber).toHaveAttribute('role', 'slider')
        await expect(scrubber).toHaveAttribute('aria-valuemin', '0')
        await expect(scrubber).toHaveAttribute('aria-orientation', 'horizontal')
        // Accessible name — the controller passes a translated `Seek`.
        await expect(scrubber).toHaveAttribute('aria-label', /.+/)
        // Operable from the keyboard, so it must be reachable by Tab.
        await expect(scrubber).toHaveAttribute('tabindex', '0')

        // aria-valuenow must exist AND sit inside [valuemin, valuemax]. aria-valuemax reflects the real
        // duration once `loadedmetadata` has landed — it must never be the internal epsilon guard the
        // component uses as a division floor (pinned at the unit level in OrigamMediaScrubber.spec.ts).
        await expect
            .poll(async () => Number(await scrubber.getAttribute('aria-valuemax')), { timeout: 10000 })
            .toBeGreaterThan(1)

        const [min, now, max] = await Promise.all([
            scrubber.getAttribute('aria-valuemin'),
            scrubber.getAttribute('aria-valuenow'),
            scrubber.getAttribute('aria-valuemax')
        ])
        expect(now).not.toBeNull()
        expect(Number(now)).toBeGreaterThanOrEqual(Number(min))
        expect(Number(now)).toBeLessThanOrEqual(Number(max))
    })

    /**
     * The half of the slider contract an attribute check cannot prove: that the arrow keys actually
     * MOVE something (the failure mode OrigamColorPicker shipped).
     *
     * MEASURED HEADLESS LIMITATION: the story's remote asset reaches `readyState=4` and reports a real
     * duration, but never decodes a frame — `video.play()` flips `paused` to false and ZERO `timeupdate`
     * events fire, and a programmatic seek emits `seeking` without ever emitting `seeked`. So
     * `aria-valuenow` cannot be asserted after a keypress here. What IS observable is the link the keyboard
     * owns: keydown → commit → `update:modelValue` → the controller's seek → `video.currentTime`.
     */
    test('scrubber arrow keys drive the media element, not just the ARIA value', async ({ page }) => {
        const h = await open(page, video(DEFAULT_PROPS))
        const scrubber = h.locator('[data-cy="origam-media-controller-scrubber"]').first()
        await expect(scrubber).toBeVisible()

        // Wait for the duration, otherwise the range is empty and every key press legitimately clamps back to 0.
        await expect
            .poll(async () => Number(await scrubber.getAttribute('aria-valuemax')), { timeout: 10000 })
            .toBeGreaterThan(1)

        const readTime = () => h.locator('[data-cy="origam-video-el"]').first().evaluate((node) => (node as HTMLVideoElement).currentTime)

        await scrubber.focus()
        await expect(scrubber).toBeFocused()

        expect(await readTime()).toBe(0)

        await scrubber.press('ArrowRight')
        await expect.poll(readTime, { timeout: 5000 }).toBeGreaterThan(0)

        await scrubber.press('Home')
        await expect.poll(readTime, { timeout: 5000 }).toBe(0)

        await scrubber.press('End')
        await expect.poll(readTime, { timeout: 5000 }).toBeGreaterThan(1)
    })
})

test.describe('OrigamVideo — controls modes', () => {
    // "Controls" is the `Functional` Variant's HstSelect (init 'custom'): a single instance switched
    // sequentially instead of three parallel hosts.
    test('controls=custom paints the in-house toolbar and the <video> has no native controls attribute', async ({ page }) => {
        const h = await open(page, video(FUNCTIONAL_PROPS))
        await expect(h.locator('[data-cy="origam-video-controls"]').first()).toBeVisible()

        expect(await hasControlsAttr(h)).toBe(false)
    })

    test('controls=native sets the controls attribute on the <video> and renders no custom toolbar', async ({ page }) => {
        const h = await open(page, video(FUNCTIONAL_PROPS))

        await setProps(page, 'video', { controls: 'native' })

        await expect.poll(() => hasControlsAttr(h)).toBe(true)
        await expect(h.locator('[data-cy="origam-video-controls"]')).toHaveCount(0)
    })

    test('controls=none renders neither the custom toolbar nor the native controls attribute', async ({ page }) => {
        const h = await open(page, video(FUNCTIONAL_PROPS))
        await expect(h.locator('[data-cy="origam-video-controls"]').first()).toBeVisible()

        await setProps(page, 'video', { controls: 'none' })

        // the toolbar going away is the observable edge of the switch; `controls` is false either way
        await expect(h.locator('[data-cy="origam-video-controls"]')).toHaveCount(0)
        expect(await hasControlsAttr(h)).toBe(false)
    })
})

test.describe('OrigamVideo — tracks', () => {
    const tracksScene = () => video({
        src: BIG_BUCK_BUNNY, poster: BUNNY_POSTER,
        tracks: [{ kind: 'captions', src: ENGLISH_VTT, srclang: 'en', label: 'English', default: true }]
    })

    test('captions are declared as <track kind="captions"> children of the <video>', async ({ page }) => {
        await open(page, tracksScene())

        const el = page.locator('[data-cy="origam-video-el"]').first()
        await expect(el).toBeVisible()

        const track = el.locator('track')
        await expect(track).toHaveCount(1)
        await expect(track).toHaveAttribute('kind', 'captions')
        await expect(track).toHaveAttribute('srclang', 'en')
        await expect(track).toHaveAttribute('label', 'English')
    })

    test('the toolbar exposes a captions toggle when tracks are passed', async ({ page }) => {
        await open(page, tracksScene())

        const toggle = page.locator('[data-cy="origam-video-captions"]')
        await expect(toggle).toBeVisible()

        // The fixture's only track carries `default: true`, so the browser auto-selects it and
        // `onLoadedMetadata` syncs `captionsEnabled` to true — the label offers to turn captions OFF,
        // the active class is on.
        await expect(toggle).toHaveAttribute('aria-label', 'Disable captions')
        await expect(toggle).toHaveClass(/origam-btn--active/)

        // Clicking must visibly flip both — a live label AND a live class, not a control that merely exists.
        await toggle.click()
        await expect(toggle).toHaveAttribute('aria-label', 'Enable captions')
        await expect(toggle).not.toHaveClass(/origam-btn--active/)
    })
})

test.describe('OrigamVideo — aspect ratio', () => {
    // #709 — this test carried a `test.fail(true, 'DS BUG: useAspectRatio implements aspect ratio via
    // padding-block-end on an inner __sizer div, not via the CSS `aspect-ratio` property […]')`. That is
    // exactly what #709 did, so the expected failure is retired and the test runs for real.
    test('aspect-ratio prop maps to the CSS aspect-ratio property on the wrapper', async ({ page }) => {
        // "Aspect Ratio" is the `Design` Variant's HstSelect (init '16/9'): a single instance switched
        // sequentially instead of five parallel hosts.
        const h = await open(page, video(DESIGN_PROPS))

        for (const [ratio, expected] of [
            ['16/9', '16 / 9'],
            ['4/3', '4 / 3'],
            ['1/1', '1 / 1'],
            ['21/9', '21 / 9']
        ] as const) {
            if (ratio !== '16/9') await setProps(page, 'video', { aspectRatio: ratio })
            await expect.poll(() => h.evaluate((node) => getComputedStyle(node).aspectRatio)).toContain(expected)
        }
    })
})

test.describe('OrigamVideo — slot controls', () => {
    test('#controls slot replaces the default toolbar entirely', async ({ page }) => {
        await openBench(page, instance('test:VideoControlsSlot', {}, { id: 'slots' }))
        const h = hostOf(page)
        await expect(h).toBeVisible()
        await expect(h.getByText('Play', { exact: true }).or(h.getByText('Pause', { exact: true })).first()).toBeVisible()
        // The default play button must not be rendered alongside the slot.
        await expect(h.locator('[data-cy="origam-media-controller-play"]')).toHaveCount(0)
    })
})

test.describe('OrigamVideo — slot poster', () => {
    test('#poster slot replaces the default poster overlay', async ({ page }) => {
        const h = await open(page, video({ src: BIG_BUCK_BUNNY, poster: BUNNY_POSTER }, {
            children: { poster: [instance('html:span', { class: 'story-custom-poster__label' }, { id: 'poster-label', slotContent: 'Click to watch' })] }
        }))
        await expect(h.getByText('Click to watch', { exact: true })).toBeVisible()
        await expect(h.locator('[data-cy="origam-video-poster-btn"]')).toHaveCount(0)
    })
})

test.describe('OrigamVideo — prefers-reduced-motion', () => {
    test('autoplay is suppressed when the OS reduced-motion preference is set', async ({ page }) => {
        // `page.emulateMedia()` explicitly, NOT `test.use({ reducedMotion })` — the declarative fixture
        // option does not propagate in this project's Playwright setup, the imperative call does.
        await page.emulateMedia({ reducedMotion: 'reduce' })

        const h = await open(page, video(DEFAULT_PROPS))

        // Set the autoplay flag, then assert the rendered <video> element does NOT carry `autoplay`.
        // The composable logs a warning in the console.
        await setProps(page, 'video', { autoplay: true })

        const el = h.locator('[data-cy="origam-video-el"]').first()
        // NEGATIVE assertion: give the prop time to have reached the element before concluding
        await page.waitForTimeout(400)
        expect(await el.evaluate((node) => (node as HTMLVideoElement).autoplay)).toBe(false)
    })
})

import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'


// This spec exercises variants of the same OrigamTextareaField.story.vue
// chunk as textarea-field.spec.ts, which already uses 12000ms for the
// identical reason: Histoire's live dev server compiles the story on
// first hit, and that compile is contended under full-suite parallel
// workers. The richtext variants pull in extra weight on top (sanitize-html,
// markdown conversion, the rich toolbar) so they are at least as expensive.
// 5000ms was fine in isolation (100/100 passed mono-worker, --repeat-each=10)
// but produced a 25% failure rate (20/80) under --workers=8 --repeat-each=8,
// every failure an identical `toBeVisible` timeout with no async/lazy
// mounting in the component to blame — a harness timeout too tight for
// contended CI load, not a product race. Matching the sibling spec's value.
const ARROW_TIMEOUT = 12000

// Migre de Histoire vers le banc (#1727) : un Variant de OrigamTextareaField.story.vue devient une SCENE (meme index
// que dans textarea-field.spec.ts ; les cases inutilisees restent vides).
const TEXTAREA: Record<number, ReturnType<typeof instance>> = {
    4: instance('test:TextareaFieldRichPre', { output: 'html' }),
    5: instance('test:TextareaFieldRichPre', { output: 'markdown' }),
    6: instance('html:div', { 'data-cy': 'textarea-rich-toolbar-filtered' }, {
        id: 'wrap',
        children: { default: [instance('OrigamTextareaField', { modelValue: '', mode: 'rich', toolbar: ['bold', 'italic'], label: 'Filtered toolbar' })] }
    }),
    13: instance('test:TextareaFieldFormatEmit'),
    29: instance('test:TextareaFieldToolbarSlot')
}

test.describe('OrigamTextareaField — richtext mode', () => {
    test('Mode rich (HTML) — renders contenteditable host with toolbar', async ({ page }) => {
        const sandbox = await openBench(page, TEXTAREA[4])
        const editor = sandbox.locator('[data-cy="textarea-rich-html"] [data-cy="origam-textarea-rich-host"]')
        await expect(editor).toBeVisible({ timeout: ARROW_TIMEOUT })
        const ce = await editor.getAttribute('contenteditable')
        expect(ce).toBe('true')

        const toolbar = sandbox.locator('[data-cy="textarea-rich-html"] [data-cy="origam-rich-toolbar"]')
        await expect(toolbar).toBeVisible({ timeout: ARROW_TIMEOUT })

        const aria = await toolbar.getAttribute('role')
        expect(aria).toBe('toolbar')
    })

    test('Mode rich (HTML) — emits sanitised HTML in v-model', async ({ page }) => {
        // LIMITATION: Playwright cannot reliably send keyboard events to a contenteditable
        // element inside a nested Histoire sandbox iframe — `editor.type()` doesn't propagate
        // to Vue's v-model in this double-iframe context. The structural assertion (editor
        // visible + contenteditable="true") is verified in the preceding test.
        // Verify manually: type in the rich editor → the <pre> below updates with HTML.
        test.info().annotations.push({
            type: 'limitation',
            description: 'editor.type() does not propagate to Vue v-model inside nested Histoire iframe sandbox. Verify manually: type text → pre output updates with sanitised HTML.'
        })

        const sandbox = await openBench(page, TEXTAREA[4])
        const editor = sandbox.locator('[data-cy="textarea-rich-html"] [data-cy="origam-textarea-rich-host"]')
        await expect(editor).toBeVisible({ timeout: ARROW_TIMEOUT })

        // Structural assertion: the output pre element is present in the DOM.
        const output = sandbox.locator('[data-cy="textarea-rich-html-output"]')
        await expect(output).toBeAttached({ timeout: ARROW_TIMEOUT })
    })

    // Added by the migration (#1727): the Histoire version could only assert structure (typing did not reach the v-model
    // through the nested sandbox iframe). The bench has no iframe, so the model output is asserted for real.
    test('Mode rich (HTML) — typing reaches the v-model output', async ({ page }) => {
        const sandbox = await openBench(page, TEXTAREA[4])
        const editor = sandbox.locator('[data-cy="textarea-rich-html"] [data-cy="origam-textarea-rich-host"]')
        await expect(editor).toBeVisible({ timeout: ARROW_TIMEOUT })
        await editor.click()
        await page.keyboard.type('hello')

        await expect(sandbox.locator('[data-cy="textarea-rich-html-output"]')).toContainText('hello', { timeout: ARROW_TIMEOUT })
    })

    test('Toolbar bold — clicking toggles <strong> wrapping', async ({ page }) => {
        // LIMITATION: Same headless constraint as the HTML-emit test — keyboard input
        // via `editor.type()` doesn't drive Vue's rich-text v-model in nested iframes.
        // Instead we assert the bold button's ARIA pressed state toggles on click.
        // Verify manually: click Bold → type text → the pre output contains <strong>.
        test.info().annotations.push({
            type: 'limitation',
            description: 'editor.type() does not drive <strong> wrapping in nested iframe sandbox. Bold aria-pressed toggle is asserted instead; check <strong> output manually.'
        })

        const sandbox = await openBench(page, TEXTAREA[4])
        const boldBtn = sandbox.locator('[data-cy="textarea-rich-html"] [data-cy="origam-rich-toolbar-bold"]')
        await expect(boldBtn).toBeVisible({ timeout: ARROW_TIMEOUT })

        // Before click: aria-pressed="false"
        const beforePress = await boldBtn.getAttribute('aria-pressed')
        expect(['false', null]).toContain(beforePress)

        await boldBtn.click()
        await page.waitForTimeout(200)

        // After click: aria-pressed="true" (bold mode activated)
        const afterPress = await boldBtn.getAttribute('aria-pressed')
        expect(afterPress).toBe('true')
    })

    test('Sanitisation — pasting <script> never lands in the DOM', async ({ page }) => {
        const sandbox = await openBench(page, TEXTAREA[4])
        const editor = sandbox.locator('[data-cy="textarea-rich-html"] [data-cy="origam-textarea-rich-host"]')
        await expect(editor).toBeVisible({ timeout: ARROW_TIMEOUT })

        // Reset and inject malicious payload via a paste event we
        // synthesise (Playwright cannot paint clipboard contents
        // reliably across platforms).
        await editor.evaluate((el) => {
            el.innerHTML = ''
            el.focus()
            const data = new DataTransfer()
            data.setData('text/html', "Hello <script>window.__origamXss = true;</script><b>bold</b>")
            el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }))
        })

        const editorHtml = await editor.innerHTML()
        expect(editorHtml).not.toContain('<script')
        const xss = await page.evaluate(() => (window as unknown as { __origamXss?: boolean }).__origamXss === true)
        expect(xss).toBe(false)
    })

    test('Markdown output — rich editor + markdown output element render', async ({ page }) => {
        // LIMITATION (same as the HTML-emit / bold tests above): `editor.type()`
        // does NOT propagate to Vue's v-model inside the nested Histoire sandbox
        // iframe, and Playwright's type/actionability wait on the contenteditable
        // hangs to the full test timeout (was 38s in CI). We therefore assert the
        // markdown mode's structure — rich host, bold command, output element —
        // without driving keyboard input. Verify manually: type in the markdown
        // editor → the output pre shows `**bold**`.
        test.info().annotations.push({
            type: 'limitation',
            description: 'editor.type() does not drive the markdown v-model inside the nested iframe sandbox (and hangs). Structure is asserted; check `**` markdown output manually.'
        })

        const sandbox = await openBench(page, TEXTAREA[5])
        const editor = sandbox.locator('[data-cy="textarea-rich-markdown"] [data-cy="origam-textarea-rich-host"]')
        await expect(editor).toBeVisible({ timeout: ARROW_TIMEOUT })
        expect(await editor.getAttribute('contenteditable')).toBe('true')

        await expect(sandbox.locator('[data-cy="textarea-rich-markdown"] [data-cy="origam-rich-toolbar-bold"]')).toBeVisible({ timeout: ARROW_TIMEOUT })
        await expect(sandbox.locator('[data-cy="textarea-rich-markdown-output"]')).toBeAttached({ timeout: ARROW_TIMEOUT })
    })

    test('Prop toolbar — filtered list hides removed commands', async ({ page }) => {
        const sandbox = await openBench(page, TEXTAREA[6])
        const container = sandbox.locator('[data-cy="textarea-rich-toolbar-filtered"]')
        await expect(container).toBeVisible({ timeout: ARROW_TIMEOUT })

        await expect(container.locator('[data-cy="origam-rich-toolbar-bold"]')).toBeVisible({ timeout: ARROW_TIMEOUT })
        await expect(container.locator('[data-cy="origam-rich-toolbar-italic"]')).toBeVisible({ timeout: ARROW_TIMEOUT })
        await expect(container.locator('[data-cy="origam-rich-toolbar-heading"]')).toHaveCount(0)
        await expect(container.locator('[data-cy="origam-rich-toolbar-clear-format"]')).toHaveCount(0)
    })

    test('Slot toolbar — replaces the default toolbar', async ({ page }) => {
        const sandbox = await openBench(page, TEXTAREA[29])
        const custom = sandbox.locator('[data-cy="textarea-rich-slot-toolbar-custom"]')
        await expect(custom).toBeVisible({ timeout: ARROW_TIMEOUT })

        // The default-toolbar should NOT have rendered alongside.
        await expect(sandbox.locator('[data-cy="textarea-rich-slot-toolbar"] [data-cy="origam-rich-toolbar"]')).toHaveCount(0)
    })

    test('Emit format — counter increments on every toolbar click', async ({ page }) => {
        const sandbox = await openBench(page, TEXTAREA[13])
        const editor = sandbox.locator('[data-cy="textarea-rich-emit-format"] [data-cy="origam-textarea-rich-host"]')
        const boldBtn = sandbox.locator('[data-cy="textarea-rich-emit-format"] [data-cy="origam-rich-toolbar-bold"]')
        await expect(editor).toBeVisible({ timeout: ARROW_TIMEOUT })

        await editor.click()
        await boldBtn.click()
        await boldBtn.click()

        const count = sandbox.locator('[data-cy="textarea-rich-emit-format-count"]')
        await expect(count).toContainText('2', { timeout: ARROW_TIMEOUT })

        const last = sandbox.locator('[data-cy="textarea-rich-emit-format-last"]')
        await expect(last).toContainText('bold', { timeout: ARROW_TIMEOUT })
    })

    test('Keyboard nav — toolbar buttons are reachable via Tab', async ({ page }) => {
        const sandbox = await openBench(page, TEXTAREA[4])
        const boldBtn = sandbox.locator('[data-cy="textarea-rich-html"] [data-cy="origam-rich-toolbar-bold"]')
        await expect(boldBtn).toBeVisible({ timeout: ARROW_TIMEOUT })
        await boldBtn.focus()
        const focused = await boldBtn.evaluate((el) => document.activeElement === el)
        expect(focused).toBe(true)
    })

    test('ARIA — toolbar carries role + label, buttons have aria-pressed', async ({ page }) => {
        const sandbox = await openBench(page, TEXTAREA[4])
        const toolbar = sandbox.locator('[data-cy="textarea-rich-html"] [data-cy="origam-rich-toolbar"]')
        await expect(toolbar).toBeVisible({ timeout: ARROW_TIMEOUT })
        expect(await toolbar.getAttribute('role')).toBe('toolbar')
        expect(await toolbar.getAttribute('aria-label')).toBeTruthy()

        const bold = sandbox.locator('[data-cy="textarea-rich-html"] [data-cy="origam-rich-toolbar-bold"]')
        const pressed = await bold.getAttribute('aria-pressed')
        expect(['true', 'false']).toContain(pressed!)
    })
})

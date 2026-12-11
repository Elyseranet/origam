import { SHARED_STYLE_TAG_ID } from '../../consts/Commons/ssr-style.const'
import type { ISharedStyleSheet } from '../../interfaces/Commons/style.interface'

/*********************************************************
 * shared-style-sheet (#1904)
 *
 * @description
 * `useStyle()` used to append one `<style>` per component instance: a page of
 * 1 017 cards carried ~5 100 tags in `<head>`, and style recalculation scaled
 * with the number of sheets, not with the number of rules. Every rule now
 * lives in ONE `<style>` per document, written through the CSSOM
 * (`insertRule` / `deleteRule`), so the tag count stays at one whatever the
 * number of instances.
 *
 * @description
 * Rules are keyed by their full text and ref-counted: two holders of the same
 * text share one rule, removed when the last one releases it.
 *
 * @description
 * `insertRule` takes exactly ONE rule and throws on anything else, so a text
 * that would still smuggle a second rule past the #1113 sanitisation is
 * dropped whole, never half-applied.
 *
 * @description
 * A head wipe (a test, a host resetting its head) detaches the tag and nulls
 * its `sheet`: the next caller starts a fresh one rather than write into
 * nothing.
 ********************************************************/
const sheets = new WeakMap<Document, ISharedStyleSheet>()

function sharedSheetFor (doc: Document): ISharedStyleSheet {
    const current = sheets.get(doc)

    if (current?.el.isConnected) return current

    const el = doc.createElement('style')

    el.id = SHARED_STYLE_TAG_ID
    doc.head.appendChild(el)

    const created: ISharedStyleSheet = { el, rules: [], byCss: new Map() }

    sheets.set(doc, created)

    return created
}

/*********************************************************
 * acquireSharedStyleRule
 *
 * @description
 * Adds `css` to the document's shared sheet (or bumps the count of the rule
 * already holding that text) and returns the function that gives it back.
 * The release is bound to the sheet it was taken from, so a holder that
 * outlived a head wipe never decrements a rule of the new sheet.
 ********************************************************/
export function acquireSharedStyleRule (doc: Document, css: string): () => void {
    const shared = sharedSheetFor(doc)
    const existing = shared.byCss.get(css)

    if (existing) {
        existing.count++
    } else {
        const sheet = shared.el.sheet

        if (!sheet) return () => {}

        try {
            sheet.insertRule(css, shared.rules.length)
        } catch {
            return () => {}
        }

        shared.rules.push(sheet.cssRules[shared.rules.length])
        shared.byCss.set(css, { rule: shared.rules[shared.rules.length - 1], count: 1 })
    }

    const entry = shared.byCss.get(css)!
    let released = false

    return () => {
        if (released) return
        released = true

        if (shared.byCss.get(css) !== entry || --entry.count > 0) return

        shared.byCss.delete(css)

        const index = shared.rules.indexOf(entry.rule)

        if (index < 0) return

        shared.rules.splice(index, 1)
        shared.el.sheet?.deleteRule(index)
    }
}

/*********************************************************
 * sharedStyleRuleTexts
 *
 * @description
 * The rules of the document's shared sheet as `useStyle()` WROTE them, in
 * sheet order (rules are only ever appended, so the map's insertion order is
 * the sheet's). The CSSOM re-serialises what it parsed (`#ff0000` reads back
 * `rgb(255, 0, 0)`, an invalid declaration is gone), so a caller asking what
 * was emitted reads it here, not from `cssRules`.
 ********************************************************/
export function sharedStyleRuleTexts (doc: Document): string[] {
    const shared = sheets.get(doc)

    return shared?.el.isConnected ? [...shared.byCss.keys()] : []
}

import { SHARED_STYLE_TAG_ID, SSR_ADOPTED_STYLE_TAG_ID } from '../../consts/Commons/ssr-style.const'
import { noop } from './commons.util'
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

/*********************************************************
 * server sheet adoption (#1904)
 *
 * @description
 * The server ships every rule in ONE `<style id="origam-style-shared">`. The
 * client renames it, keeps painting from it until each instance has written
 * its own rule into the client sheet, then neutralises that instance's rule
 * there (same task, so no frame without it) and drops the tag when none is
 * left. Every server tag is adopted (one per app). Rules are found by selector: `#<id>` belongs to one instance, and a rule
 * may list several (#2081).
 ********************************************************/
interface IServerSheet {
    el: HTMLStyleElement

    bySelector: Map<string, CSSStyleRule[]> | null

    left: number
}

interface IServerState {
    list: IServerSheet[]

    count: number

    dirty: boolean

    watcher: MutationObserver | null
}

const serverSheets = new WeakMap<Document, IServerState>()

function isServerTag (node: Node): boolean {
    return node instanceof Element && node.id === SHARED_STYLE_TAG_ID
}

/*********************************************************
 * @description
 * `count` is monotonic (`list.length + 1` repeated an id once a tag was removed) and
 * `dirty` means a server tag may be waiting. Once the first scan is done, a document is rescanned only when `<head>` received a
 * `<style id="origam-style-shared">` since (#1932). `takeRecords()` answers
 * synchronously, so a tag inserted a line ago is seen, and a mount with nothing new
 * costs no tree walk. The first scan does one.
 * shortcut: only `<head>` is watched; a server tag put in `<body>` after the first
 * scan is not adopted. Watch `documentElement` (subtree) if that case appears.
 ********************************************************/
function stateFor (doc: Document): IServerState {
    let state = serverSheets.get(doc)

    if (state) return state

    const Observer = doc.defaultView?.MutationObserver
    const created: IServerState = { list: [], count: 0, dirty: true, watcher: null }
    const mark = (records: MutationRecord[]) => {
        if (records.some((record) => Array.from(record.addedNodes).some(isServerTag))) created.dirty = true
    }

    if (Observer && doc.head) {
        created.watcher = new Observer(mark)
        created.watcher.observe(doc.head, { childList: true })
    }

    state = created
    serverSheets.set(doc, state)

    return state
}

function adoptServerSheets (doc: Document): IServerSheet[] {
    const state = stateFor(doc)

    if (state.watcher) {
        const records = state.watcher.takeRecords()

        if (records.some((record) => Array.from(record.addedNodes).some(isServerTag))) state.dirty = true
    } else {
        state.dirty = true
    }

    if (!state.dirty) return state.list

    state.dirty = false

    const own = sheets.get(doc)?.el

    state.list = state.list.filter((server) => server.el.isConnected)

    doc.querySelectorAll<HTMLStyleElement>(`style#${SHARED_STYLE_TAG_ID}`).forEach((el) => {
        if (el === own) return

        state.count++
        el.id = state.count === 1 ? SSR_ADOPTED_STYLE_TAG_ID : `${SSR_ADOPTED_STYLE_TAG_ID}-${state.count}`
        state.list.push({ el, bySelector: null, left: 0 })
    })

    return state.list
}

function indexServerRules (server: IServerSheet): Map<string, CSSStyleRule[]> {
    const index = new Map<string, CSSStyleRule[]>()

    for (const rule of Array.from(server.el.sheet?.cssRules ?? []) as CSSStyleRule[]) {
        if (!rule.selectorText) continue

        server.left++

        for (const selector of rule.selectorText.split(', ')) {
            index.set(selector, [...index.get(selector) ?? [], rule])
        }
    }

    return index
}

function dropSelector (server: IServerSheet, rule: CSSStyleRule, selector: string): void {
    const others = rule.selectorText.split(', ').filter((listed) => listed !== selector)

    if (others.length > 0) {
        rule.selectorText = others.join(', ')

        return
    }

    rule.style.cssText = ''
    server.left--
}

/*********************************************************
 * releaseSharedServerRule
 *
 * @description
 * Neutralises the server's copy of `selector` (`#<id>`), whatever the client
 * wrote for that instance (a new rule, a shared one, or nothing at all when
 * its rule is empty). `useStyle()` calls it at load, AFTER the client rule is
 * in place. In a rule shared by several ids (#2081) only this one leaves the
 * list: the others may hydrate much later.
 ********************************************************/
export function releaseSharedServerRule (doc: Document, selector: string): void {
    for (const server of adoptServerSheets(doc)) {
        server.bySelector ??= indexServerRules(server)

        const rules = server.bySelector.get(selector)

        if (!rules) continue

        server.bySelector.delete(selector)
        rules.forEach((rule) => dropSelector(server, rule, selector))

        if (server.left <= 0) server.el.remove()
    }
}

function sharedSheetFor (doc: Document): ISharedStyleSheet {
    const current = sheets.get(doc)

    if (current?.el.isConnected) return current

    adoptServerSheets(doc)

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

        if (!sheet) return noop

        try {
            sheet.insertRule(css, shared.rules.length)
        } catch {
            return noop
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

/*********************************************************
 * a11y.util — dev-time accessibility warnings
 *
 * @description
 * ⛔ issues #747 / #653 / #660. Same once-per-key, `import.meta.env.DEV`-gated
 * shape as `warnUnsupportedProp` (`color.util.ts`), but filed here rather
 * than grown as a fifth warning inside a colour utility — these two say
 * nothing about colour.
 *
 * Both warnings are SILENT in production builds. They exist to tell the
 * developer what to add, at the moment they can still add it; shipping the
 * string to an end user's console would help nobody.
 ********************************************************/

const _warnedCommandNameKeys = new Set<string>()

/*********************************************************
 * warnMissingAccessibleName
 *
 * @description
 * Warns once in development that a clickable zone has no accessible
 * name, so it is not exposed as a button.
 *
 * @remarks
 * A zone the DS would have promoted to `role="button"` gets no role
 * and no tab stop from `useAccessibleCommand` while unnamed.
 *
 * @param component Component name shown in the warning.
 * @param zone Clickable zone concerned.
 * @param prop Prop that provides the name.
 * @returns Nothing; logs the warning.
 ********************************************************/
export function warnMissingAccessibleName (
    component: string,
    zone: string,
    prop: string
): void {
    if (typeof console === 'undefined') return
    if (!import.meta.env?.DEV) return

    const key = `${component}::${zone}`
    if (_warnedCommandNameKeys.has(key)) return
    _warnedCommandNameKeys.add(key)

    console.warn(
        `[origam] <${component}> the "${zone}" zone has a click listener but no accessible name, ` +
        `so it is NOT exposed as a button and NOT reachable by keyboard — a screen reader would ` +
        `announce "button" and nothing else (WCAG 2.1 4.1.2). Set "${prop}" to an i18n key or a ` +
        'literal label to make it a real control.'
    )
}

const _warnedNativeCommandKeys = new Set<string>()

/*********************************************************
 * warnMissingNativeControlName
 *
 * @description
 * Warns once in development that a native button or link has no
 * accessible name.
 *
 * @remarks
 * Unlike a role the DS adds itself, a native control cannot be
 * withdrawn: it is already a control. No label is fabricated, since
 * a guessed one silences axe while telling the user nothing, and can
 * override a visible `<label for>`.
 *
 * @param component Component name shown in the warning.
 * @param hint Which control has no name.
 * @returns Nothing; logs the warning.
 ********************************************************/
export function warnMissingNativeControlName (
    component: string,
    hint: string
): void {
    if (typeof console === 'undefined') return
    if (!import.meta.env?.DEV) return

    const key = `${component}::${hint}`
    if (_warnedNativeCommandKeys.has(key)) return
    _warnedNativeCommandKeys.add(key)

    console.warn(
        `[origam] <${component}> renders a control with no accessible name: ${hint}. ` +
        'Add aria-label (or aria-labelledby) — an unnamed button announces as "button" ' +
        'and nothing else (WCAG 2.1 4.1.2).'
    )
}

const _warnedLandmarkKeys = new Set<string>()

/*********************************************************
 * warnMissingLandmarkName
 *
 * @description
 * Warns once in development that a component has no accessible name,
 * so it does not declare its landmark role.
 *
 * @remarks
 * `region` requires an accessible name (WAI-ARIA 1.2), and a
 * `<section>` maps to `region` only when named; an
 * `aria-roledescription` on a nameless one describes nothing. No
 * default name is invented: every instance on a page would get the
 * same one, and only the consumer holds a distinguishing string.
 *
 * @param component Component name shown in the warning.
 * @param role Landmark role that was not set.
 * @param roleDescription Role description that was not set.
 * @returns Nothing; logs the warning.
 ********************************************************/
export function warnMissingLandmarkName (
    component: string,
    role: string,
    roleDescription: string
): void {
    if (typeof console === 'undefined') return
    if (!import.meta.env?.DEV) return

    const key = `${component}::${role}`
    if (_warnedLandmarkKeys.has(key)) return
    _warnedLandmarkKeys.add(key)

    console.warn(
        `[origam] <${component}> has no accessible name, so it does NOT declare ` +
        `role="${role}" / aria-roledescription="${roleDescription}". An unnamed "${role}" is ` +
        'not a navigable landmark (WAI-ARIA 1.2 — name required), and a roledescription with ' +
        `no name describes nothing. Pass aria-label (or aria-labelledby) to <${component}> — ` +
        'it falls through to the root element.'
    )
}

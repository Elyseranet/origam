/*********************************************************
 * CARD_INTERACTIVE_CHILD_SELECTOR
 *
 * @description
 * Descendants that handle a click themselves. A click that lands on one of them
 * (button, link, form control, panel header…) is not a click on the card (#1765).
 ********************************************************/
export const CARD_INTERACTIVE_CHILD_SELECTOR = 'a[href], button, input, select, textarea, summary, label, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"])'

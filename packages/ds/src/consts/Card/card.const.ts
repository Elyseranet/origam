/*********************************************************
 * CARD_INTERACTIVE_CHILD_SELECTOR
 *
 * @description
 * CSS selector of the card's descendants that handle clicks
 * themselves: a click on one of them does not count as a click on
 * the card.
 ********************************************************/
export const CARD_INTERACTIVE_CHILD_SELECTOR = 'a[href], button, input, select, textarea, summary, label, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"])'

/**
 * Visual variants applied to elevation-driven components (Btn, Card, Chip…).
 * Mirrors the Vuetify / origam-design-system taxonomy so consumers can swap
 * design systems without re-learning the API.
 */
export enum VARIANT {
    /*********************************************************
     * TEXT
     *
     * @description
     * Text-only surface — no background fill.
     ********************************************************/
    TEXT = 'text',
    /*********************************************************
     * FLAT
     *
     * @description
     * Filled background with no elevation shadow.
     ********************************************************/
    FLAT = 'flat',
    /*********************************************************
     * ELEVATED
     *
     * @description
     * Filled background with box-shadow elevation.
     ********************************************************/
    ELEVATED = 'elevated',
    /*********************************************************
     * TONAL
     *
     * @description
     * Subtle tonal fill derived from the intent color.
     ********************************************************/
    TONAL = 'tonal',
    /*********************************************************
     * OUTLINED
     *
     * @description
     * Border only — no background fill.
     ********************************************************/
    OUTLINED = 'outlined',
    /*********************************************************
     * PLAIN
     *
     * @description
     * Minimal chrome — blends into any surface.
     ********************************************************/
    PLAIN = 'plain',
    /**
     * Glassmorphism — translucent tint of the current text color plus a
     * backdrop-filter blur. Browsers without `backdrop-filter` get a
     * slightly stronger tint as the fallback (handled in the SCSS via
     * `@supports`). Pairs cleanly with `color="primary"` etc. — the
     * variant only owns the chrome, not the foreground color.
     */
    GHOST = 'ghost'
}

/**
 * Visual variants specific to text input controls (TextField, NumberField,
 * PasswordField, etc.). Distinct from `VARIANT` because the rendering
 * conventions for inputs (filled / underlined / solo) differ from those of
 * action surfaces (elevated / tonal / outlined).
 */
export enum VARIANT_INPUT {
    /*********************************************************
     * UNDERLINED
     *
     * @description
     * Input has a bottom border only — classic Material Design style.
     ********************************************************/
    UNDERLINED = 'underlined',
    /*********************************************************
     * FILLED
     *
     * @description
     * Input has a filled background with a bottom border — Material filled style.
     ********************************************************/
    FILLED = 'filled',
    /*********************************************************
     * SOLO
     *
     * @description
     * Elevated card-like input with no visible border at rest.
     ********************************************************/
    SOLO = 'solo',
    /*********************************************************
     * OUTLINED
     *
     * @description
     * Input with a full surrounding border — the most common accessible style.
     ********************************************************/
    OUTLINED = 'outlined',
    /*********************************************************
     * PLAIN
     *
     * @description
     * Borderless, backgroundless input — minimal chrome for inline editing.
     ********************************************************/
    PLAIN = 'plain'
}

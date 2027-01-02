/*********************************************************
 * FONT_FAMILY
 *
 * @description
 * Font-family token keys, mapped to `--origam-font__family---{key}`: sans
 * (Sora, Inter, system fonts), mono (JetBrains Mono, Fira Code), serif
 * (Georgia, Times New Roman) and display (same as sans unless a theme changes
 * it).
 ********************************************************/
export enum FONT_FAMILY {
    /** Sans-serif stack. */
    SANS = 'sans',
    /** Monospace stack. */
    MONO = 'mono',
    /** Serif stack. */
    SERIF = 'serif',
    /** Display stack, for headings. */
    DISPLAY = 'display'
}

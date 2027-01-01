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
    /*********************************************************
     * SANS
     *
     * @description
     * Sans-serif stack.
     ********************************************************/
    SANS = 'sans',
    /*********************************************************
     * MONO
     *
     * @description
     * Monospace stack.
     ********************************************************/
    MONO = 'mono',
    /*********************************************************
     * SERIF
     *
     * @description
     * Serif stack.
     ********************************************************/
    SERIF = 'serif',
    /*********************************************************
     * DISPLAY
     *
     * @description
     * Display stack, for headings.
     ********************************************************/
    DISPLAY = 'display'
}

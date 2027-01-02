/**
 * Font-size token keys. Map to `--origam-font__size---{key}`:
 * xs 0.625rem · sm 0.75rem · md 0.875rem · lg 1rem · xl 1.125rem ·
 * 2xl 1.25rem · 3xl 1.5rem · 4xl 1.875rem · 5xl 2.25rem
 *
 * The four largest rungs are named `XL_2` … `XL_5` rather than `2XL` …
 * `5XL` because a TypeScript identifier cannot start with a digit. The
 * emitted VALUES are the canonical token keys (`'2xl'`, …) — only the
 * member identifiers carry the reordering.
 */
export enum FONT_SIZE {
    /** 0.625rem. */
    XS = 'xs',
    /** 0.75rem. */
    SM = 'sm',
    /** 0.875rem. */
    MD = 'md',
    /** 1rem. */
    LG = 'lg',
    /** 1.125rem. */
    XL = 'xl',
    /** 1.25rem. */
    XL_2 = '2xl',
    /** 1.5rem. */
    XL_3 = '3xl',
    /** 1.875rem. */
    XL_4 = '4xl',
    /** 2.25rem. */
    XL_5 = '5xl'
}

import type { IOrigamTheme } from '../interfaces/Commons/theme.interface'

// origam's DEFAULT identity authored as clean IOrigamTheme objects —
// vars (semantic + scale tokens) + per-component default props, NO CSS dump.
// Component variables reference the semantic tier, so these few vars cascade to
// every component.
//   - origamLightTheme : no name, no mode → injected at `:root` (the default).
//   - origamDarkTheme  : mode:'dark'      → injected at `[data-mode="dark"]`.
// Component default props live on the mode-less light object so they apply in
// BOTH modes (no duplication); dark only retunes colour + brand shadows.

/*********************************************************
 * #1514 — identity of the A1 brand kit
 *
 * @description
 * Violet #6a56f6 (actions), papier #f7f5ef (light page), encre #1b1127
 * (light text / dark page), lavender surfaces #f5edff / #e9e0ff, Sora.
 * Every value here is mirrored in light.css / dark.css (#615 parity spec).
 * @description
 * The kit's sun #ffc529 is the `accent` action intent (#1522): ink text on
 * the sun fill (11.48), and a dark rung (#765928) as TEXT on light surfaces,
 * where the sun itself is 1.45:1.
 * @description
 * Violet used as TEXT is never #6a56f6 itself (4.51:1 on papier, 3.88:1 on
 * lavender, 3.70:1 on encre). Light uses #614edd (min 4.55:1 over papier,
 * #fffaf7, both lavenders and bgSubtle); dark uses #9284f8 (min 4.58:1 over
 * encre and its derived surfaces).
 * @description
 * `feedback.success` / `feedback.warning` `fgSubtle` move one rung darker
 * (green-800 #166534, amber-800 #92400e): the 700 rung measured 3.96:1 on
 * the lavender #e9e0ff (5.63 / 5.59 now).
 * @description
 * `text.tertiary` aligns on `secondary` (#1044 precedent): #737373 is
 * 4.35:1 on papier. `typo.family.sans` names Sora, but the DS ships no
 * @font-face: Sora renders only if the app loads it.
 * @description
 * Shadows: kit "card" = `md`, kit "floating" = `lg`; xs / sm / xl are a ramp
 * on the ink. Radii by value: md = 10, xl = 16, 2xl = 24, lg stays 12.
 * @description
 * Buttons are rounded rectangles, 12px (`radius---lg`, #1555: the brand kit
 * MOCKUP shows rounded rectangles; its CSS `border-radius: 999px` contradicted
 * the image, and #1514 had followed the CSS — the image now wins) through the
 * TOKENS `--origam-btn---border-radius` and `--origam-btn-group---border-radius`
 * (BtnGroup / BtnToggle follow), declared in light.css / dark.css
 * only (this theme carries no component-tier var, and the root block never
 * overrides it), NOT through `components['origam-btn'].rounded`.
 * Deliberate PROPS-FIRST exception, decided by the owner: a theme prop is
 * emitted as an INLINE style, which beats the scoped `var()` of every
 * component that nests an OrigamBtn (measured: OrigamInlineEdit's action
 * button went from 4px to 9999px under the former pill). The mechanism
 * defect is #1523.
 ********************************************************/

export const origamLightTheme: IOrigamTheme = {
    label: 'Origam',
    description: 'Paper and ink surfaces with a violet action colour — the default origam identity (A1 brand kit).',

    vars: {
        color: {
            surface: {
                default: '#f7f5ef',
                raised: '#fffaf7',
                sunken: '#e9e0ff',
                overlay: '#f5edff',
                disabled: '#e6e6e6'
            },
            text: {
                primary: '#1b1127',
                secondary: '#525252',
                tertiary: '#525252',
                disabled: '#a3a3a3',
                inverse: '#ffffff',
                onColor: '#ffffff',
                ink: '#1b1127'
            },
            action: {
                primary: {
                    bg: '#6a56f6',
                    bgHover: '#614edd',
                    bgDisabled: '#e6e6e6',
                    bgSubtle: '#f3f1fe',
                    fg: '#ffffff',
                    fgDisabled: '#a3a3a3',
                    fgSubtle: '#614edd'
                },
                secondary: {
                    bg: '#f5f5f5',
                    bgHover: '#e6e6e6',
                    bgDisabled: '#fafafa',
                    fg: '#171717',
                    fgDisabled: '#a3a3a3'
                },
                accent: {
                    bg: '#ffc529',
                    bgHover: '#ddaa29',
                    bgActive: '#bb8f28',
                    bgSubtle: '#fff6dd',
                    fg: '#1b1127',
                    fgSubtle: '#765928',
                    indicator: '#987428',
                    indicatorFg: '#0a0a0a'
                },
                ghost: {
                    bg: 'rgba(0, 0, 0, 0)',
                    bgHover: '#f5f5f5',
                    bgDisabled: 'rgba(0, 0, 0, 0)',
                    fg: '#614edd',
                    fgDisabled: '#a3a3a3'
                }
            },
            border: {
                default: '#a3a3a3',
                subtle: '#d4d4d4',
                'subtle-alpha': 'rgba(0, 0, 0, 0.08)',
                strong: '#404040',
                ghost: 'rgba(0, 0, 0, 0.08)',
                focus: '#6a56f6'
            },
            feedback: {
                danger: { bg: '#dc2626', bgSubtle: 'rgba(220, 38, 38, 0.08)', fg: '#ffffff', fgSubtle: '#b91c1c', border: '#dc2626' },
                info: { bg: '#2563eb', bgSubtle: 'rgba(37, 99, 235, 0.08)', fg: '#ffffff', fgSubtle: '#1d4ed8', border: '#2563eb' },
                success: { bg: '#15803d', bgSubtle: 'rgba(22, 163, 74, 0.08)', fg: '#ffffff', fgSubtle: '#166534', border: '#15803d' },
                warning: { bg: '#b45309', bgSubtle: 'rgba(217, 119, 6, 0.08)', fg: '#ffffff', fgSubtle: '#92400e', border: '#b45309' }
            }
        },
        rounded: {
            none: '0px',
            xs: '2px',
            sm: '4px',
            md: '10px',
            lg: '12px',
            xl: '16px',
            '2xl': '24px',
            full: '9999px'
        },
        border: {
            width: { '0': '0px', thin: '1px', '2': '2px', '4': '4px' },
            style: { solid: 'solid', dashed: 'dashed', dotted: 'dotted' }
        },
        typo: {
            family: {
                sans: "'Sora', Inter, ui-sans-serif, system-ui, sans-serif",
                serif: "Georgia, 'Times New Roman', serif",
                mono: "'JetBrains Mono', 'Fira Code', monospace"
            },
            size: {
                xs: '0.625rem',
                sm: '0.75rem',
                md: '0.875rem',
                lg: '1rem',
                xl: '1.125rem',
                '2xl': '1.25rem',
                '3xl': '1.5rem',
                '4xl': '1.875rem',
                '5xl': '2.25rem'
            },
            weight: { regular: 400, medium: 500, semibold: 600, bold: 700 },
            lineHeight: { none: 1, tight: 1.25, snug: 1.375, normal: 1.5, relaxed: 1.625, loose: 2 },
            letterSpacing: {
                tight: '-0.025em',
                normal: '0em',
                wide: '0.0094em',
                wider: '0.0125em',
                widest: '0.0893em'
            }
        },
        shadow: {
            none: '0px 0px 0px 0px rgba(0,0,0,0)',
            xs: '0px 1px 2px 0px rgba(27,17,39,0.06)',
            sm: '0px 4px 12px 0px rgba(27,17,39,0.08)',
            md: '0px 8px 24px 0px rgba(27,17,39,0.10)',
            lg: '0px 16px 40px 0px rgba(27,17,39,0.16)',
            xl: '0px 24px 56px 0px rgba(27,17,39,0.22)',
            'btn-primary': 'rgba(255, 255, 255, 0.20) 0px 1px 0px 0px inset, rgba(106, 86, 246, 0.50) 0px 8px 24px -8px',
            'btn-secondary': 'none',
            'card-elevated': '0 1px 3px rgba(27, 17, 39, 0.04), 0 8px 24px -16px rgba(27, 17, 39, 0.18)',
            'glow-primary': 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 8px 24px -8px rgba(106, 86, 246, 0.5)'
        },
        spacing: {
            '0': '0px',
            '1': '4px',
            '2': '8px',
            '3': '12px',
            '4': '16px',
            '5': '20px',
            '6': '24px',
            '8': '32px',
            '10': '40px',
            '12': '48px',
            '14': '56px',
            '16': '64px',
            '20': '80px'
        },
        motion: {
            duration: {
                instant: '0ms',
                fast: '100ms',
                normal: '150ms',
                medium: '200ms',
                slow: '280ms',
                xslow: '400ms'
            },
            easing: {
                linear: 'cubic-bezier(0, 0, 1, 1)',
                standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
                accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
                decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
                sharp: 'cubic-bezier(0.4, 0, 0.6, 1)'
            }
        }
    },

    cssVars: {},

    components: {
        'origam-alert': { tag: 'div', density: 'default' },
        'origam-audio': { tag: 'article', variant: 'expanded', position: 'relative' },
        /*********************************************************
         * origam-avatar — no forced `color` (#530)
         *
         * @description
         * A global constant foreground can't stay readable against every
         * `bgColor` a consumer picks (a text-secondary grey by default is
         * fine unstyled; violet-on-amber or violet-on-blue once a consumer
         * sets `bgColor="warning"`/`"info"` is not). Leaving `color` unset
         * lets `OrigamAvatar`'s own per-instance auto-contrast
         * (`useStateEffect`, `bgColor` → matching `fg` token) do the job it
         * was built for instead of being pre-empted by a static default.
         ********************************************************/
        'origam-avatar': { tag: 'span', size: 'default', rounded: 'full' },
        'origam-badge': { tag: 'div', location: 'top right' },
        'origam-blockquote': { tag: 'blockquote', variant: 'default' },
        'origam-bottom-nav': { tag: 'nav', position: 'start' },
        'origam-bracket': { tag: 'div', variant: 'single-elimination', color: 'primary' },
        'origam-breadcrumb': { tag: 'nav', density: 'default' },
        'origam-btn': { variant: 'text', size: 'small' },
        'origam-btn-group': { variant: 'text', size: 'small' },
        'origam-btn-toggle': { variant: 'text', size: 'small' },
        'origam-card': { tag: 'div', density: 'default', rounded: 'lg', border: true },
        'origam-checkbox': { density: 'default' },
        'origam-chip': { size: 'small', color: 'primary', pill: true, border: true },
        'origam-clipboard': { tag: 'span' },
        'origam-code': { tag: 'figure', rounded: 'lg' },
        'origam-color-picker-field': { density: 'default', border: true, rounded: true },
        'origam-confirm-wrapper': { density: 'default' },
        'origam-contextual-menu': { location: 'right' },
        'origam-counter': { tag: 'div' },
        'origam-data-table': { tag: 'div', density: 'default' },
        'origam-date-picker-field': { density: 'default', border: true, rounded: true },
        'origam-divider': { color: 'var(--origam-color__border---default)' },
        'origam-drawer': { tag: 'nav', location: 'left' },
        'origam-empty-state': { size: 'md', align: 'center' },
        'origam-field': { variant: 'outlined', density: 'default' },
        'origam-file-field': { density: 'default', border: true, rounded: true },
        'origam-grid': { gap: '1rem', tag: 'ul' },
        'origam-grid-item': { tag: 'li' },
        'origam-input': { density: 'default' },
        'origam-kbd': { variant: 'outlined' },
        'origam-list': { tag: 'div', density: 'compact' },
        'origam-loader': { tag: 'span' },
        'origam-main': { tag: 'main' },
        'origam-masonry': { tag: 'div', gap: 'md', align: 'top' },
        'origam-menu': { location: 'bottom' },
        'origam-messages': { tag: 'div', density: 'default' },
        'origam-number-field': { border: true, rounded: true },
        'origam-number-format': { tag: 'span' },
        'origam-overlay': { location: 'bottom' },
        'origam-pagination': { tag: 'nav' },
        'origam-parallax': { tag: 'div' },
        'origam-password-field': { density: 'default', rounded: true },
        'origam-progress': { tag: 'div', size: 'default' },
        'origam-qr-code': { tag: 'div', color: 'currentColor' },
        'origam-rating-field': { tag: 'div', size: 'default' },
        'origam-select': { border: true, rounded: true, variant: 'outlined', density: 'compact' },
        'origam-sheet': { border: true, borderColor: 'var(--origam-color__border---default)' },
        'origam-skeleton': { variant: 'text' },
        'origam-slider-field': { variant: 'field' },
        'origam-snackbar': { location: 'bottom', border: true, rounded: true, elevation: 1 },
        'origam-stepper': { size: 'default' },
        'origam-switch': { density: 'compact' },
        'origam-system-bar': { tag: 'div' },
        'origam-table': { tag: 'div', border: true, rounded: 'lg' },
        'origam-tabs': { tag: 'div', variant: 'default' },
        'origam-text-field': { rounded: 'lg', variant: 'outlined', density: 'compact' },
        'origam-text-mask': { tag: 'span', align: 'left' },
        'origam-textarea-field': { density: 'default', rounded: true },
        'origam-theme-provider': { tag: 'div' },
        'origam-timeline': { tag: 'div' },
        'origam-title': { tag: 'h2' },
        'origam-toolbar': { tag: 'header', density: 'default' },
        'origam-tooltip': { location: 'right' },
        'origam-treeview': { density: 'default', size: 'default' },
        'origam-watermark': { tag: 'div', color: 'currentColor' },
        'origam-window': { tag: 'div' },
        'origam-calendar': { rounded: 'lg', density: 'compact', border: true },
        'origam-chart': { rounded: 'lg' },
        'origam-color-picker': { rounded: 'lg', border: true },
        'origam-data-list': { rounded: 'lg', density: 'compact', border: true },
        'origam-date-picker': { rounded: 'lg', border: true },
        'origam-expansion-panel': { rounded: 'md', density: 'compact', border: true },
        'origam-otp-input-field': { variant: 'outlined' },
        'origam-radio': { density: 'compact' },
        'origam-selection-control': { density: 'compact' }
    }
}

export const origamDarkTheme: IOrigamTheme = {
    mode: 'dark',
    label: 'Origam',
    description: 'Paper and ink surfaces with a violet action colour — the default origam identity (A1 brand kit).',

    vars: {
        color: {
            /*********************************************************
             * #1514 — surfaces derived from the ink #1b1127
             *
             * @description
             * The kit gives only the ink. Fixed-step sRGB mixes, per channel
             * `round(ink * (1 - t) + target * t)`:
             *   raised   = ink → white  4 %   #241b30
             *   overlay  = ink → white  8 %   #2d2438
             *   disabled = ink → white 16 %   #3f374a
             *   sunken   = ink → black 25 %   #140d1d
             * and the borders: subtle 12 % #362e41, default 20 % #494152,
             * strong 56 % #9b96a0 (all ink → white).
             ********************************************************/
            surface: {
                default: '#1b1127',
                raised: '#241b30',
                sunken: '#140d1d',
                overlay: '#2d2438',
                disabled: '#3f374a'
            },
            text: {
                primary: '#fafafa',
                secondary: '#a3a3a3',
                /*********************************************************
                 * #1044 — tertiary corrigé
                 *
                 * @description
                 * Était '#737373' (neutral-500), copié du mode clair sans
                 * réadapter : 4.18:1 sur ce fond, sous AA (4.5:1). Aligné sur
                 * dark.css (neutral-400, 7.85:1) — voir sa note pour la
                 * mesure complète et pourquoi ce rung s'aplatit sur secondary.
                 ********************************************************/
                tertiary: '#a3a3a3',
                disabled: '#525252',
                inverse: '#0a0a0a',
                onColor: '#ffffff',
                ink: '#fafafa'
            },
            action: {
                primary: {
                    bg: '#6a56f6',
                    bgHover: '#614edd',
                    bgDisabled: '#262626',
                    bgSubtle: '#2f225b',
                    fg: '#ffffff',
                    fgDisabled: '#525252',
                    fgSubtle: '#9284f8'
                },
                secondary: {
                    bg: '#262626',
                    bgHover: '#404040',
                    bgDisabled: '#171717',
                    fg: '#fafafa',
                    fgDisabled: '#525252'
                },
                accent: {
                    bg: '#ffc529',
                    bgHover: '#ddaa29',
                    bgActive: '#bb8f28',
                    bgSubtle: 'rgba(255, 197, 41, 0.12)',
                    fg: '#1b1127',
                    fgSubtle: '#ffc529',
                    indicator: '#ffc529',
                    indicatorFg: '#1b1127'
                },
                ghost: {
                    bg: 'rgba(0, 0, 0, 0)',
                    bgHover: '#262626',
                    bgDisabled: 'rgba(0, 0, 0, 0)',
                    fg: '#9284f8',
                    fgDisabled: '#525252'
                }
            },
            border: {
                default: '#494152',
                subtle: '#362e41',
                'subtle-alpha': 'rgba(255, 255, 255, 0.08)',
                strong: '#9b96a0',
                ghost: 'rgba(255, 255, 255, 0.08)',
                focus: '#9284f8'
            },
            feedback: {
                danger: { bg: '#dc2626', bgSubtle: 'rgba(220, 38, 38, 0.12)', fg: '#ffffff', fgSubtle: '#f87171', border: '#f87171' },
                info: { bg: '#2563eb', bgSubtle: 'rgba(37, 99, 235, 0.12)', fg: '#ffffff', fgSubtle: '#60a5fa', border: '#60a5fa' },
                success: { bg: '#15803d', bgSubtle: 'rgba(22, 163, 74, 0.12)', fg: '#ffffff', fgSubtle: '#6ee7b7', border: '#6ee7b7' },
                warning: { bg: '#b45309', bgSubtle: 'rgba(217, 119, 6, 0.12)', fg: '#ffffff', fgSubtle: '#fbbf24', border: '#fbbf24' }
            }
        },
        shadow: {
            'btn-primary': 'rgba(255, 255, 255, 0.08) 0px 1px 0px 0px inset, rgba(106, 86, 246, 0.50) 0px 8px 24px -8px',
            'btn-secondary': 'none',
            'card-elevated': 'inset 0 1px 0 rgba(255, 255, 255, 0.03), 0 8px 24px -16px rgba(0, 0, 0, 0.6)',
            'glow-primary': 'inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 8px 24px -8px rgba(106, 86, 246, 0.5)'
        }
    },

    cssVars: {},

    components: {
        'origam-alert': { tag: 'div', density: 'default' },
        'origam-audio': { tag: 'article', variant: 'expanded', position: 'relative' },
        /*********************************************************
         * origam-avatar — no forced `color` (#530)
         *
         * @description
         * A global constant foreground can't stay readable against every
         * `bgColor` a consumer picks (a text-secondary grey by default is
         * fine unstyled; violet-on-amber or violet-on-blue once a consumer
         * sets `bgColor="warning"`/`"info"` is not). Leaving `color` unset
         * lets `OrigamAvatar`'s own per-instance auto-contrast
         * (`useStateEffect`, `bgColor` → matching `fg` token) do the job it
         * was built for instead of being pre-empted by a static default.
         ********************************************************/
        'origam-avatar': { tag: 'span', size: 'default', rounded: 'full' },
        'origam-badge': { tag: 'div', location: 'top right' },
        'origam-blockquote': { tag: 'blockquote', variant: 'default' },
        'origam-bottom-nav': { tag: 'nav', position: 'start' },
        'origam-bracket': { tag: 'div', variant: 'single-elimination', color: 'primary' },
        'origam-breadcrumb': { tag: 'nav', density: 'default' },
        'origam-btn': { variant: 'text', size: 'small' },
        'origam-btn-group': { variant: 'text', size: 'small' },
        'origam-btn-toggle': { variant: 'text', size: 'small' },
        'origam-card': { tag: 'div', density: 'default', rounded: 'lg', border: true },
        'origam-checkbox': { density: 'default' },
        'origam-chip': { size: 'small', color: 'primary', pill: true, border: true },
        'origam-clipboard': { tag: 'span' },
        'origam-code': { tag: 'figure', rounded: 'lg' },
        'origam-color-picker-field': { density: 'default', border: true, rounded: true },
        'origam-confirm-wrapper': { density: 'default' },
        'origam-contextual-menu': { location: 'right' },
        'origam-counter': { tag: 'div' },
        'origam-data-table': { tag: 'div', density: 'default' },
        'origam-date-picker-field': { density: 'default', border: true, rounded: true },
        'origam-divider': { color: 'var(--origam-color__border---default)' },
        'origam-drawer': { tag: 'nav', location: 'left' },
        'origam-empty-state': { size: 'md', align: 'center' },
        'origam-field': { variant: 'outlined', density: 'default' },
        'origam-file-field': { density: 'default', border: true, rounded: true },
        'origam-grid': { gap: '1rem', tag: 'ul' },
        'origam-grid-item': { tag: 'li' },
        'origam-input': { density: 'default' },
        'origam-kbd': { variant: 'outlined' },
        'origam-list': { tag: 'div', density: 'compact' },
        'origam-loader': { tag: 'span' },
        'origam-main': { tag: 'main' },
        'origam-masonry': { tag: 'div', gap: 'md', align: 'top' },
        'origam-menu': { location: 'bottom' },
        'origam-messages': { tag: 'div', density: 'default' },
        'origam-number-field': { border: true, rounded: true },
        'origam-number-format': { tag: 'span' },
        'origam-overlay': { location: 'bottom' },
        'origam-pagination': { tag: 'nav' },
        'origam-parallax': { tag: 'div' },
        'origam-password-field': { density: 'default', rounded: true },
        'origam-progress': { tag: 'div', size: 'default' },
        'origam-qr-code': { tag: 'div', color: 'currentColor' },
        'origam-rating-field': { tag: 'div', size: 'default' },
        'origam-select': { border: true, rounded: true, variant: 'outlined', density: 'compact' },
        'origam-sheet': { border: true, borderColor: 'var(--origam-color__border---default)' },
        'origam-skeleton': { variant: 'text' },
        'origam-slider-field': { variant: 'field' },
        'origam-snackbar': { location: 'bottom', border: true, rounded: true, elevation: 1 },
        'origam-stepper': { size: 'default' },
        'origam-switch': { density: 'compact' },
        'origam-system-bar': { tag: 'div' },
        'origam-table': { tag: 'div', border: true, rounded: 'lg' },
        'origam-tabs': { tag: 'div', variant: 'default' },
        'origam-text-field': { rounded: 'lg', variant: 'outlined', density: 'compact' },
        'origam-text-mask': { tag: 'span', align: 'left' },
        'origam-textarea-field': { density: 'default', rounded: true },
        'origam-theme-provider': { tag: 'div' },
        'origam-timeline': { tag: 'div' },
        'origam-title': { tag: 'h2' },
        'origam-toolbar': { tag: 'header', density: 'default' },
        'origam-tooltip': { location: 'right' },
        'origam-treeview': { density: 'default', size: 'default' },
        'origam-watermark': { tag: 'div', color: 'currentColor' },
        'origam-window': { tag: 'div' },
        'origam-calendar': { rounded: 'lg', density: 'compact', border: true },
        'origam-chart': { rounded: 'lg' },
        'origam-color-picker': { rounded: 'lg', border: true },
        'origam-data-list': { rounded: 'lg', density: 'compact', border: true },
        'origam-date-picker': { rounded: 'lg', border: true },
        'origam-expansion-panel': { rounded: 'md', density: 'compact', border: true },
        'origam-otp-input-field': { variant: 'outlined' },
        'origam-radio': { density: 'compact' },
        'origam-selection-control': { density: 'compact' }
    }
}

export const origamTheme: IOrigamTheme[] = [origamLightTheme, origamDarkTheme]

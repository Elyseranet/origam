/*********************************************************
 * Family -> npm package table of 3.0.0 (#1709)
 *
 * @description
 * `src/` stays ONE source tree; the build cuts it into these packages.
 * A component family, and its folder in every layer (`consts/Btn/`, `types/Btn/`…),
 * belongs to the package that lists it. Everything else is `core`: `Commons/`,
 * directives, themes, locales, stylesheets, Nuxt module, root entries.
 *
 * A package may only depend on packages declared ABOVE it: that order is what
 * keeps the graph acyclic. Enforced by `guards/package-boundaries.mjs`.
 ********************************************************/
export const CORE = 'core'

export const PACKAGES = {
    core: {
        dependsOn: [],
        families: [
            'App', 'Avatar', 'Blockquote', 'Btn', 'Card', 'Chip', 'ClientOnly', 'DefaultsProvider', 'Divider',
            'ExpansionPanel', 'Figure', 'Grid', 'Grids', 'Icon', 'Img', 'ItemGroup', 'Kbd', 'Layout', 'Lazy', 'List',
            'Loader', 'Main', 'Masonry', 'NumberFormat', 'Page', 'Progress', 'Responsive', 'Section', 'Sheet',
            'Skeleton', 'Slide', 'SystemBar', 'TextMask', 'ThemeProvider', 'Title', 'Toolbar', 'Transition',
            'VirtualScroll', 'Watermark', 'Window'
        ]
    },
    nav: {
        dependsOn: ['core'],
        families: ['BottomNav', 'Breadcrumb', 'Pagination', 'Stepper', 'Tabs', 'Timeline']
    },
    overlay: {
        dependsOn: ['core'],
        families: ['CommandPalette', 'ContextualMenu', 'Dialog', 'Drawer', 'Menu', 'Overlay', 'Tooltip']
    },
    feedback: {
        dependsOn: ['core', 'overlay'],
        families: ['Alert', 'Badge', 'Clipboard', 'EmptyState', 'InfiniteScroll', 'Snackbar']
    },
    form: {
        dependsOn: ['core', 'nav', 'overlay'],
        families: [
            'AddMore', 'Calendar', 'Checkbox', 'ColorPicker', 'ColorPickerField', 'ConfirmWrapper', 'Counter',
            'DatePicker', 'DatePickerField', 'Field', 'FileField', 'Form', 'InlineEdit', 'Input', 'Label', 'Messages',
            'NumberField', 'OtpInputField', 'PasswordField', 'Picker', 'Radio', 'RatingField', 'Select',
            'SelectionControl', 'SliderField', 'Switch', 'TextField', 'TextareaField', 'WizardForm'
        ]
    },
    data: {
        dependsOn: ['core', 'nav', 'form'],
        families: ['Bracket', 'Code', 'DataList', 'DataTable', 'QrCode', 'Table', 'Treeview']
    },
    media: {
        dependsOn: ['core', 'overlay', 'form'],
        families: ['Audio', 'Carousel', 'Media', 'Parallax', 'Video']
    },
    chart: {
        dependsOn: ['core'],
        families: ['Chart']
    }
}

/*********************************************************
 * packageOf
 *
 * @description
 * Package that owns a file, from its path relative to `src/` (`consts/Btn/btn.const.ts`).
 ********************************************************/
export function packageOf (relPath, packages = PACKAGES) {
    const [, folder, file] = relPath.split('/')
    if (!file) return CORE
    return Object.keys(packages).find(name => packages[name].families.includes(folder)) ?? CORE
}

import type { IMigrationRemoval, IMigrationRename, IMigrationStep } from '~/interfaces/migration.interface'

/**
 * Guide de migration 2 → 3 (#1709). Le code reste ici et non dans les locales (`@` et accolades).
 * ⛔ Les étapes `pending` dépendent des lots 4 (createOrigam léger) et 5 (paquets) : à revérifier sur leur livraison.
 */
export const MIGRATION_STEPS: readonly IMigrationStep[] = [
    {
        id: 'update',
        titleKey: 'migration.steps.update.title',
        titleFallback: 'Update',
        textKey: 'migration.steps.update.text',
        textFallback: 'Move to origam 3. Your imports from origam do not change.',
        code: 'npm install origam@3',
        lang: 'bash'
    },
    {
        id: 'register',
        titleKey: 'migration.steps.register.title',
        titleFallback: 'Components are no longer registered for you',
        textKey: 'migration.steps.register.text',
        textFallback: 'createOrigam() no longer registers components and directives. Import the ones you use, or keep the previous behaviour by passing them all.',
        code: `import { createOrigam } from 'origam'
import * as components from 'origam/components'
import * as directives from 'origam/directives'

app.use(createOrigam({ components, directives }))`,
        lang: 'ts',
        pending: true
    },
    {
        id: 'icons',
        titleKey: 'migration.steps.icons.title',
        titleFallback: 'Icons used by name',
        textKey: 'migration.steps.icons.text',
        textFallback: 'If you use icons by name, such as mdi-home, install the MDI font and import its stylesheet.',
        code: `// npm install @mdi/font
import '@mdi/font/css/materialdesignicons.css'`,
        lang: 'ts',
        pending: true
    },
    {
        id: 'nuxt',
        titleKey: 'migration.steps.nuxt.title',
        titleFallback: 'Nuxt',
        textKey: 'migration.steps.nuxt.text',
        textFallback: 'Remove lite: false from the module options. Components are imported automatically unless you set autoImport: false.',
        pending: true
    },
    {
        id: 'deep_imports',
        titleKey: 'migration.steps.deep_imports.title',
        titleFallback: 'Deep imports',
        textKey: 'migration.steps.deep_imports.text',
        textFallback: 'Deep paths such as origam/utils/Commons/… no longer exist: import from origam/utils. Stop reading files in node_modules/origam/dist.',
        pending: true
    }
]

/** À remplir avec les lots 1 et 2. */
export const MIGRATION_RENAMES: readonly IMigrationRename[] = []
export const MIGRATION_REMOVALS: readonly IMigrationRemoval[] = []

export const MIGRATION_MODULES_CODE = 'npm install @elyseranet/origam-core @elyseranet/origam-chart'

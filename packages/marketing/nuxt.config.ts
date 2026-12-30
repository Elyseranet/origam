import { resolve } from 'node:path'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

import { MARKETING_DEFAULTS } from './src/consts/marketing.const'
import { I18N_LOCALES, I18N_COOKIE_KEY } from './src/consts/i18n.const'
import { LEGAL_DEFAULTS } from './src/consts/legal.const'
import { geekThemes } from './src/themes/geek.theme'
import { glassThemes } from './src/themes/glass.theme'
import { cartoonThemes } from './src/themes/cartoon.theme'
import { editorialThemes } from './src/themes/editorial.theme'
import { materialThemes } from './src/themes/material.theme'
import { ecomThemes } from './src/themes/ecom.theme'
import { appleThemes } from './src/themes/apple.theme'
import { BRAND_HEAD_LINKS } from './src/consts/brand.const'
import { origamThemes } from './src/themes/origam.theme'
import { ensoThemes } from './src/themes/enso.theme'
// The DS's own UN-NAMED baseline (name-less → ROOT-scoped, always merged in by
// `activeDefaultsFor` regardless of the active brand — see its doc comment).
// Imported straight from SOURCE, matching `src/themes/origam.theme.ts`'s own
// note: `nuxt.config.ts` loads via jiti at config-load time, before the DS lib
// is built, so a `dist`-bound `origam/themes` import would break `nuxt prepare`.
import { origamTheme as origamBaseline } from '../ds/src/themes/origam.theme'

// Single source of truth for the displayed version: the published `origam`
// package version. Read at build time so badges/translations never need a
// manual edit on release — bump packages/ds/package.json and it flows here.
const dsVersion = JSON.parse(
    readFileSync(fileURLToPath(new URL('../ds/package.json', import.meta.url)), 'utf-8')
).version as string

const ORIGAM_SRC_TSCONFIG = {
    compilerOptions: {
        paths: {
            origam: ['../../ds/src/origam.ts'],
            'origam/*': ['../../ds/src/*/index.ts']
        }
    }
}

export default defineNuxtConfig({
    compatibilityDate: '2026-05-27',
    devtools: { enabled: !process.env.CI },
    ssr: true,

    // Project convention (cf. CLAUDE.md) — srcDir is `src/`, not Nuxt 4's
    // default `app/`. Internal structure (app.vue, layouts, pages, …) is
    // unchanged, only the root folder name.
    srcDir: 'src',
    serverDir: 'src/server',

    // Production build only needs runnable output, not source maps. Nuxt emits
    // SERVER source maps by default in prod (~570 .mjs.map / ~67 MB here); rollup
    // holds them in memory during the Nitro bundle step, which is exactly where
    // the RAM-constrained deploy container OOM-kills the build. Disabling both
    // channels removes that memory spike with zero runtime impact.
    sourcemap: {
        server: false,
        client: false
    },

    typescript: {
        strict: true,
        typeCheck: false,
        shim: false,
        // #1193 — type-check `origam` against the DS SOURCES, never `packages/ds/dist`.
        // dist ships SFCs with their types stripped, so every lambda/prop-derived value
        // there is an `implicit any` counted in the ratchet: the count then depended on
        // whether dist was built on the machine. Same remedy as the playground (#1141).
        // Type-check only: bundler resolution is untouched.
        tsConfig: ORIGAM_SRC_TSCONFIG,
        nodeTsConfig: ORIGAM_SRC_TSCONFIG,
        sharedTsConfig: ORIGAM_SRC_TSCONFIG
    },

    // ⛔ The origam module is referenced by SOURCE PATH, not by the bare
    // `origam/nuxt` specifier — see #565.
    //
    // `modules: []` entries are resolved by Nuxt/exsolve at config-load time,
    // through the `origam` package's `exports` map. `./nuxt` there points at
    // `dist/src/nuxt/module.js`, which only exists after `npm run build -w origam`.
    // Nothing builds `ds` during `npm ci` (it carries no postinstall —
    // only `prepublishOnly`, which npm publish runs and pnpm install does not),
    // so on a virgin worktree the specifier resolved to a file that was not on
    // disk yet and `nuxt prepare` aborted, making `npm ci` exit 1.
    //
    // The `vite.resolve.alias` block at the bottom of this file could not help:
    // it governs bundling, not Nuxt's module resolution. Pointing straight at
    // the source makes this entry consistent with the 11 sibling `origam/*`
    // aliases already declared there, and with how `tests`
    // resolves the DS (`packages/tests/vitest.config.ts` states outright that
    // its aliases exist so specs "don't require a full `npm run build -w origam`").
    // Measured: identical module output either way — 218 registered Origam
    // components, byte-for-byte the same list, with and without `ds/dist`.
    modules: [
        resolve(__dirname, '../ds/src/nuxt/module.ts'),
        '@nuxtjs/seo',
        '@nuxtjs/i18n'
    ],

    origam: {
        // ⛔ Le site n'a PLUS de sélecteur de thème de marque : il rend toujours
        // `enso` (#1649, décision propriétaire ; il rendait `origam` depuis #1515,
        // 2026-11-26). `origam` reste la copie neutre du DS et la marque de
        // référence du Theme Builder, enregistrée plus bas. Seul le mode
        // clair / sombre reste au choix du visiteur.
        //
        // Les 8 marques restent ENREGISTRÉES (`themes` ci-dessous) : le Theme
        // Builder (`/theming`), `HomeThemes` et `WhyOrigamThemeDemo` les rendent
        // dans des sous-arbres `<OrigamThemeProvider theme="…">`, pas sur `<html>`.
        //
        // `cookieName` : le DS lit `cookie ?? defaultTheme` côté serveur
        // (`resolveServerTheme()`, `packages/ds/src/nuxt/plugin.server.ts`) et
        // l'ancien cookie `origam-theme` d'un visiteur (`cartoon`, …) y serait
        // encore honoré. On renomme donc le cookie de marque : personne ne l'écrit
        // plus, et l'ancien n'est plus lu. Le cookie de MODE garde son nom
        // (`modeCookieName`), la persistance clair / sombre est intacte.
        //
        // `defaultTheme` se déclare ICI et jamais dans `app.head.htmlAttrs` :
        // unhead réécrit `<html>` après l'hydratation (cf. le bloc `head` plus bas).
        // Épinglé par `packages/tests/e2e/marketing-theme-honored.spec.ts`.
        cookieName: 'origam-site-theme',
        defaultTheme: 'enso',
        // #1103 — `auto` : sans cookie, le serveur n'épingle aucun mode et inline
        // les deux (le sombre sous `@media (prefers-color-scheme: dark)`), donc
        // un visiteur en système sombre ne voit plus de flash clair -> sombre.
        defaultMode: 'auto',
        // Brand themes authored as clean IOrigamTheme objects (semantic vars,
        // light + dark). Component default props are inherited from the origam
        // base theme (origam identity, name-less → applies to every brand).
        //
        // ⛔ #360 (v3.0.0 harvest) — `createOrigam()` used to prefix EVERY
        // install (this one included) with this exact un-named baseline. It no
        // longer does, so it is listed here explicitly, FIRST, so every brand
        // below still layers on top of it exactly as before (`activeDefaultsFor`
        // always merges the name-less theme's `components` first, brand-named
        // entries override). Omitting it would silently drop any component
        // default prop a brand theme does not itself redeclare.
        themes: [
            ...origamBaseline,
            ...geekThemes,
            ...glassThemes,
            ...cartoonThemes,
            ...editorialThemes,
            ...materialThemes,
            ...ecomThemes,
            ...appleThemes,
            // Thème neutre de base (identité DS par défaut) — enregistré pour que le
            // playground /theming puisse RESET son sous-arbre via theme="origam".
            ...origamThemes,
            // #1649 — marque du site, rendue par défaut sur <html>.
            ...ensoThemes
        ]
    },

    ogImage: {
        enabled: false
    },

    // The /admin backoffice is not public-facing. It is already gated (client
    // middleware on the pages, server middleware on the API), so listing it is
    // not a vulnerability — but an administration surface has no business in a
    // public sitemap, and advertising it only invites probing.
    sitemap: {
        // `/enso` : page de contrôle interne de la refonte enso (#1570), en noindex.
        exclude: ['/admin', '/admin/**', '/enso', '/*/enso']
    },

    robots: {
        disallow: ['/admin']
    },

    // @nuxtjs/seo 6 bundles nuxt-ai-ready and nuxt-skew-protection, enabled by default.
    // Neither existed before the upgrade: keep the site behaviour unchanged.
    aiReady: false,
    skewProtection: false,

    components: [
        { path: '~/components', pathPrefix: false }
    ],

    experimental: {
        viewTransition: true
    },

    // #2013 — en mode `lite` le CSS des composants DS n'est plus dans `entry.css` (charge en premier) mais par composant.
    // Nuxt l'inlinait aussi dans le <body>, apres le CSS scope de la page parente : a specificite egale
    // (`.origam-sheet[data-v]` vs `.home-themes__tile[data-v]`) le DS reprenait la main sur les surcharges du site.
    // On n'inline que le CSS du site ; celui du DS reste en <link>, donc avant.
    features: {
        inlineStyles: (id?: string) => !/Origam[A-Za-z]*\.vue/.test(id ?? '')
    },

    css: [
        // Mode `lite` du module : la feuille MDI n'est plus injectee, le site utilise des classes `mdi-*`.
        '@mdi/font/css/materialdesignicons.css',
        // Polices auto-hébergées (#761) — doit précéder les thèmes, qui se
        // contentent de référencer les familles par leur nom.
        '~/assets/css/fonts.css',
        'origam/tokens/css/dark',
        '~/assets/css/themes/_shared.css',
        '~/assets/css/base.css',
        '~/assets/css/home.css',
        // #1570 — choix clair / sombre des décors enso (`.enso-art`) selon `data-mode`.
        '~/assets/css/enso.css',
        // #1730 — View Transitions du catalogue (filtrage, changement de page), coupées sous reduced-motion.
        '~/assets/css/view-transitions.css',
        // Icônes aquarelle Origam (sprites WebP dans public/brand/icons/) :
        // `<i class="og og-c-button" />`, taille via `--og-size`. Généré par build_sprite.py.
        '~/assets/css/origam-icons.css'
    ],

    runtimeConfig: {
        // Admin backoffice auth (server-only — never exposed to the client).
        // Generate adminPasswordHash: node -e "const {scryptSync,randomBytes}=require('crypto');
        //   const s=randomBytes(16).toString('hex');
        //   console.log(s+':'+scryptSync('YOUR_PASSWORD',s,64).toString('hex'))"
        adminPasswordHash: '',  // NUXT_ADMIN_PASSWORD_HASH
        sessionPassword: '',    // NUXT_SESSION_PASSWORD (min 32 chars)

        public: {
            githubRepo: process.env.NUXT_PUBLIC_GITHUB_REPO ?? MARKETING_DEFAULTS.githubRepo,
            npmPkg: process.env.NUXT_PUBLIC_NPM_PKG ?? MARKETING_DEFAULTS.npmPkg,
            npmVersion: process.env.NUXT_PUBLIC_NPM_VERSION ?? dsVersion,
            siteUrl: process.env.NUXT_PUBLIC_SITE_URL ?? MARKETING_DEFAULTS.siteUrl,
            donateUrl: process.env.NUXT_PUBLIC_DONATE_URL ?? MARKETING_DEFAULTS.donateUrl,
            youtubeUrl: process.env.NUXT_PUBLIC_YOUTUBE_URL ?? '',
            legal: { ...LEGAL_DEFAULTS }
        }
    },

    site: {
        url: process.env.NUXT_PUBLIC_SITE_URL ?? MARKETING_DEFAULTS.siteUrl,
        name: MARKETING_DEFAULTS.siteName,
        description: MARKETING_DEFAULTS.siteDescription,
        defaultLocale: MARKETING_DEFAULTS.defaultLocale
    },

    app: {
        head: {
            titleTemplate: `%s · ${MARKETING_DEFAULTS.siteName}`,
            // ⛔ NE JAMAIS remettre `data-theme` / `data-mode` ici.
            //
            // Ils y étaient en dur (`'geek'` / `'light'`) depuis le 2026-06-12
            // (`958a1b6fa`), quand le site n'avait que deux thèmes de
            // démonstration, et cassaient le theming du site entier depuis.
            //
            // ⚠️ L'apparence du site (`origam`) est déclarée plus haut, en
            // `origam.defaultTheme`, là où le DS la lit : un attribut de `head`
            // écrase le choix du visiteur (ici le MODE) à chaque rendu.
            //
            // Ce bloc est rendu par unhead, qui réécrit `<html>` APRÈS
            // l'hydratation. Le serveur émettait le bon thème (le DS le pose
            // par requête via `useHead` dans `plugin.server.ts`), puis unhead
            // le remplaçait. Trace capturée en patchant `setAttribute` :
            //
            //   +1117 ms  data-theme="origam"   applyToDocument (DS)
            //   +1296 ms  data-theme="origam"   applyToDocument (DS)
            //   +1359 ms  data-theme="geek"     trackCtx → _renderDOMHead (unhead)
            //
            // Le dernier write gagne. Portée mesurée, 7 cas sur 7 : toutes les
            // pages, et le MODE — `dark` choisi par cookie
            // ressortait en `light`. Le bouton clair / sombre ne survivait à
            // aucun rechargement.
            //
            // Gardé par `packages/tests/e2e/marketing-theme-honored.spec.ts`.
            // Pas de `htmlAttrs.lang` ici : Nuxt 4.7 refuse un `lang` figé quand un
            // module i18n est installé. `@nuxtjs/i18n` pose `<html lang>` par locale.
            link: [
                ...BRAND_HEAD_LINKS

                // ⛔ #761 — plus aucune police distante ici. Les trois familles
                // (Fraunces, Inter, JetBrains Mono) sont servies par ce site
                // depuis public/fonts/, déclarées dans assets/css/fonts.css.
                // Ne PAS réintroduire de <link> vers fonts.googleapis.com : la
                // page /privacy affirme qu'aucun tiers n'est contacté.
            ]
        }
    },

    build: {
        transpile: ['origam']
    },

    nitro: {
        typescript: { tsConfig: ORIGAM_SRC_TSCONFIG },
        // TypeORM loads `pg` through a dynamic require() that Nitro's tracer
        // cannot follow: without this, `pg` is absent from
        // .output/server/node_modules and every DB read fails (#1166).
        externals: {
            traceInclude: [createRequire(import.meta.url).resolve('pg')]
        },
        esbuild: {
            options: {
                tsconfigRaw: {
                    compilerOptions: {
                        experimentalDecorators: true
                    }
                }
            }
        },
        serverAssets: [
            {
                baseName: 'db-seed',
                dir: fileURLToPath(new URL('./src/assets/seed', import.meta.url))
            },
            {
                baseName: 'locales',
                dir: fileURLToPath(new URL('./src/assets/locales', import.meta.url))
            },
            {
                baseName: 'sql',
                dir: fileURLToPath(new URL('./src/assets/sql', import.meta.url))
            }
        ]
    },

    // #1544 — ancienne adresse de l'écran des textes de l'accueil.
    routeRules: {
        '/admin/home': { redirect: '/admin/texts/home' },
        '/fr/admin/home': { redirect: '/fr/admin/texts/home' }
    },

    i18n: {
        locales: I18N_LOCALES,
        defaultLocale: 'en',
        strategy: 'prefix_except_default',
        // restructureDir is resolved relative to <rootDir> (v10 default: 'i18n/').
        // Project convention puts locales under <srcDir>/assets/locales/ (cf.
        // CLAUDE.md), so restructureDir points at src/assets and langDir stays
        // the default 'locales' — resolved path: src/assets/locales/.
        restructureDir: 'src/assets',
        langDir: 'locales',
        compilation: { strictMessage: false },
        detectBrowserLanguage: {
            useCookie: true,
            cookieKey: I18N_COOKIE_KEY,
            redirectOn: 'root',
            alwaysRedirect: false
        }
        // Pas de `baseUrl` : @nuxtjs/i18n lit l'URL du site dans le site config (`site.url`), ce qui évite le désaccord signalé par [Nuxt Site Config] (#1581).
    },

    vite: {
        optimizeDeps: {
            include: [
                'shiki',
                'qrcode-generator',
                '@vue/devtools-kit'
            ]
        },
        worker: {
            format: 'es'
        },
        resolve: {
            alias: {
                // ⛔ The four `origam/tokens/css/*` sheets are aliased to SOURCE
                // for the same reason as `modules[]` above — see #774.
                //
                // One of them is declared in this file's own `css[]` array
                // (`dark`); the other three are injected into `nuxt.options.css`
                // by the DS Nuxt module (`primitive`, `light`, `utilities` —
                // `packages/ds/src/nuxt/module.ts:106-116`). Nuxt funnels that
                // array into the virtual `#build/css.mjs`, whose imports the
                // bundler resolves through the `origam` package's `exports` map
                // — and every `./tokens/css/*` entry there points into `dist/`,
                // which only `npm run build -w origam` creates.
                //
                // Measured on a worktree with no `packages/ds/dist`:
                // `npm run build -w @origam/marketing` exited 1 on
                // `Rolldown failed to resolve import "origam/tokens/css/primitive"`.
                // The token stylesheets are hand-maintained sources committed
                // under `ds/src/assets/css/tokens/` and `dist/` only copies
                // them, so pointing at the source is lossless.
                'origam/tokens/css/primitive': resolve(__dirname, '../ds/src/assets/css/tokens/primitive.css'),
                'origam/tokens/css/light': resolve(__dirname, '../ds/src/assets/css/tokens/light.css'),
                'origam/tokens/css/dark': resolve(__dirname, '../ds/src/assets/css/tokens/dark.css'),
                'origam/tokens/css/utilities': resolve(__dirname, '../ds/src/assets/css/tokens/origam-utilities.css'),
                'origam/nuxt': resolve(__dirname, '../ds/src/nuxt/module.ts'),
                'origam/components': resolve(__dirname, '../ds/src/components'),
                'origam/composables': resolve(__dirname, '../ds/src/composables'),
                'origam/directives': resolve(__dirname, '../ds/src/directives'),
                'origam/enums': resolve(__dirname, '../ds/src/enums'),
                'origam/consts': resolve(__dirname, '../ds/src/consts'),
                'origam/utils': resolve(__dirname, '../ds/src/utils'),
                'origam/types': resolve(__dirname, '../ds/src/types'),
                'origam/interfaces': resolve(__dirname, '../ds/src/interfaces'),
                // Pas d'alias `origam/services` : le repertoire source a ete
                // renomme en `classes/` par 63120a402 (2026-08-19) et l'alias
                // pointait depuis sur un chemin inexistant. L'entree `exports`
                // jumelle est retiree du paquet en 2.18.0 ; cet alias suit.
                'origam/themes': resolve(__dirname, '../ds/src/themes')
            }
        }
    }
})

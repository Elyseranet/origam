# Security waivers

The pre-delivery policy requires **zero `high` or `critical` advisory** before a
feature merge or a release. A waiver suspends that rule for one specific
advisory, and only under the conditions below.

A waiver is not a way to make an alert quiet. It is a decision that the alert is
**not actionable** and that we accept a measured risk, in writing, with a date
and a way out. Anything that can be fixed is fixed instead.

## Rules

1. **Explicit approval by the maintainer.** Never granted by an agent or a
   contributor on their own initiative.
2. **Written justification**, including the dependency chain and an assessment
   of whether the vulnerable code is *reachable* in our usage.
3. **A remediation ticket**, so the waiver has an owner and an exit.
4. **A review date.** A waiver with no expiry becomes permanent by neglect.

Waivers live in `pnpm.auditConfig.ignoreGhsas` (root `package.json`). Every entry
there **must** have a matching section here — an unexplained identifier in that
list is a policy breach in itself.

---

## Active waivers

Keep this list short by preference: a waiver is the fallback for what cannot be
fixed, not a way to close a ticket.

### GHSA-fc5q-39xc-vjpf (`picomatch`)

- **Granted**: 2026-11-17, by the maintainer (Arnaud Prioul), explicitly
- **Review date**: 2026-12-17
- **Remediation ticket**: #1370 (found while closing #1366, PR #1369)
- **Why a waiver**: no patched version is published (`patched_versions: <0.0.0`).
  Re-checked with `npm view picomatch versions` on 2026-11-17: 4.0.7 is the
  latest release and `vulnerable_versions` is `<=4.0.7`.

| advisory | severity | module | chain |
|---|---|---|---|
| GHSA-fc5q-39xc-vjpf | high | `picomatch <=4.0.7` (ReDoS through single-branch repeated extglobs) | 18 408 audit paths. Tooling: `eslint-plugin-vue`, `typescript-eslint`, `lint-staged`, `vite`, `vitest`, `unbuild`, `histoire`, `vitepress`. Runtime chain: `nuxt@4.6.4`, `@nuxtjs/seo`, `@nuxtjs/i18n`, `typeorm` (`tinyglobby` / `fdir` > `picomatch`) |

- **Reachability** (assessment, not a proof): unlike the entries above, the
  module **is shipped** in `packages/marketing/.output/server`
  (`picomatch`, `tinyglobby`, `fdir` in its `node_modules`). The only runtime
  importer found in the server bundle is
  `typeorm/util/DirectoryExportedClassesLoader.js`, which globs the entity /
  migration patterns of the `DataSource` configuration — server config, never
  user input. `vue-router` only declares it (traced `package.json`). The
  published `origam` package carries no occurrence (`packages/ds/dist`: 0).
  A ReDoS needs an attacker-controlled pattern; none was found.
- **Exit**: as soon as a patched `picomatch` is published, force it with an
  override, drop the `ignoreGhsas` entry and re-run `pnpm audit` with a
  positive control (re-pin the vulnerable version, see the advisory return).

### GHSA-vfj7-8cjw-p6xm (`braces`), GHSA-hp3w-g68c-fv3c (`sprintf-js`)

> **GHSA-hp3w-g68c-fv3c (`sprintf-js`) : LEVÉE le 2026-12-05** (#1727). La seule chaîne qui y menait
> (`@origam/stories > histoire > gray-matter > js-yaml@3 > argparse@1`) est supprimée avec
> `packages/stories` ; `sprintf-js` n'est plus dans `pnpm-lock.yaml`. Entrée retirée de
> `ignoreGhsas`. La ligne du tableau ci-dessous est conservée pour l'historique.
>
> **GHSA-86w9-cpqp-85rv (`node-forge`) : LEVÉE le 2026-11-01** (#1301). `node-forge` 1.4.1 est publié
> et corrige l'avis (`vulnerable_versions: <=1.4.0`, vérifié via l'API npm bulk advisories) ;
> l'override `node-forge@1: ^1.4.2` résout 1.4.2. Entrée retirée de `ignoreGhsas`. Les lignes
> ci-dessous qui la mentionnent sont conservées pour l'historique.

- **Granted**: 2026-10-13, by the maintainer (Arnaud Prioul), explicitly
- **Review date**: 2026-11-13
- **Remediation ticket**: #1070 (parent audit ticket: #1065, PR #1068)
- **Why a waiver**: no patched version is published for any of the three
  (`patched_versions: <0.0.0`). Re-checked with `npm view` on 2026-10-13:
  `node-forge` 1.4.0, `braces` 3.0.3 and `sprintf-js` 1.1.3 are the latest
  releases. Removing the source was investigated and is not possible.

| advisory | severity | module | chain |
|---|---|---|---|
| GHSA-86w9-cpqp-85rv | high | `node-forge <=1.4.0` (RSA PKCS#1 v1.5 signature verification accepts extra nested DigestAlgorithm elements) | `nuxt > @nuxt/nitro-server > nitropack@2.13.4 > listhen > node-forge`. `nitropack` 2.13.4 and `listhen` 1.10.1 are the latest; `listhen` still depends on `node-forge ^1.4.0`. `nuxt` 4.6.1 / `@nuxt/cli` 4.0.1 dropped the CLI path, `nitropack` 2.x keeps its own |
| GHSA-vfj7-8cjw-p6xm | high | `braces <=3.0.3` (stack exhaustion on deeply nested brace patterns) | `@nuxtjs/i18n > @intlify/unplugin-vue-i18n > fast-glob > micromatch@4.0.8 > braces`, and `nitropack > globby > fast-glob > micromatch`. `vite-plugin-commonjs` (declared, never imported) was removed from `packages/ds` but is not the main source |
| GHSA-hp3w-g68c-fv3c | moderate | `sprintf-js <=1.1.3` | `@origam/stories > histoire > gray-matter > js-yaml@3 > argparse@1 > sprintf-js@1.0.3` |

- **Reachability** (assessment, not a proof): all three are build and dev
  tooling. After `pnpm -F @origam/marketing build`, `.output/server` contains no
  occurrence of `node-forge`, `braces` or `listhen`. Patterns and certificates
  are not supplied by end users: glob patterns come from build configuration,
  and `listhen` HTTPS is a dev-server feature. `sprintf-js` is reached only by
  the stories package (dev).
- **Exit**: drop the matching `ignoreGhsas` entry as soon as a patched version
  is published or the chain no longer resolves the module.

### GHSA-g3hv-75wg-m249 (`minimatch`), GHSA-3g3m-2fjr-6pw4 (`glob`)

- **Granted**: 2026-11-01, by the maintainer (Arnaud Prioul), explicitly
- **Review date**: 2027-02-01
- **Remediation ticket**: #1301
- **Why a waiver**: severity **moderate**. No fix exists in the major line in use:
  fixes are published only in `minimatch >=11.0.1` and `glob >=14.0.2`. Every
  consumer's latest release still declares the old major, so there is no consumer
  version to move to (checked with `npm view` on 2026-11-01). A cross-major
  override was not retained: unmeasured risk on lint, nitropack build and tests.

| module | versions | pulled by (latest version, range it declares) |
|---|---|---|
| `minimatch` | 10.2.6 | `eslint` 10.14 (`^10.2.6`), `@eslint/config-array` 0.23.5 (`^10.2.4`), `@typescript-eslint/typescript-estree` 8.72 (`^10.2.2`), `glob@13` |
| `minimatch` | 9.0.9 | `glob@10.5.0`, `editorconfig` (latest 3.0.2, `~10.2.4`) |
| `minimatch` | 5.1.9 | `readdir-glob` (latest 3.0.0, `^10.2.2`) |
| `glob` | 13.0.6 | `@vercel/nft` 1.11.0 (`^13`) |
| `glob` | 10.5.0 | `archiver-utils` 5.0.2 (`^10`), `js-beautify` (latest 2.0.3, `^13.0.6`) |

- **Reachability** (assessment, not a proof): lint, build (nitropack) and test
  tooling only. Absent from the published `origam` tarball (its dependencies are
  `@mdi/font` and `qrcode-generator`) and absent from
  `packages/marketing/.output/server/node_modules` after a build. Patterns come
  from configuration, not end users.
- **Exit**: drop both entries as soon as eslint, `@typescript-eslint`,
  `@vercel/nft`, `archiver-utils` and `js-beautify` publish a version accepting
  the new major, or the chain no longer resolves the modules.

### GHSA-gcqx-w48m-w2h4 (`deepmerge`)

- **Granted**: 2026-10-28, by the maintainer (Arnaud Prioul), explicitly
- **Review date**: 2027-01-28
- **Remediation ticket**: #1277
- **Why a waiver**: severity **low**. No patched version is published
  (`patched_versions: <0.0.0`, `deepmerge >=4.2.0 <=4.3.1`: `mergeObject()` allows
  prototype poisoning). `deepmerge@4.3.1` is the latest 4.x, and
  `@rollup/plugin-node-resolve@16.0.3` (latest) still depends on `^4.2.2`.
- **Chain**: `@rollup/plugin-node-resolve@16.0.3 > deepmerge@4.3.1`, reached through
  `unbuild` (`packages/ds` devDependency) and `nuxt > @nuxt/nitro-server > nitropack`.
- **Reachability** (assessment, not a proof): build tooling only, absent from the
  published `origam` tarball; the inputs are build configuration, not end-user data.
- **Exit**: drop the `ignoreGhsas` entry as soon as a patched `deepmerge` is
  published or `@rollup/plugin-node-resolve` stops depending on it.

### Retired: `patches/@nuxt__devtools@3.4.2.patch` (not a waiver)

Forcing `simple-git@3` to `^4.0.2` (3 critical/high advisories, fixed only in
`>=4`) broke `@nuxt/devtools` 3.4.2, which did `import Git from 'simple-git'`;
`simple-git` 4 has no default export. A one-line patch switched it to a named
import.

**Retired on 2026-11-25 (#1070).** `@nuxt/devtools` 3.4.4 no longer depends on
`simple-git`, and devtools was its only consumer in the tree. The devtools
override moved to `^3.4.4`; the patch, `pnpm.patchedDependencies` and the
`simple-git@3` override were removed. `simple-git` is no longer in the lockfile.

---

## Revoked

### GHSA-w3rx-r6r6-pgpr and GHSA-5p2g-fcmc-qvqq — `image-size`

- **Granted**: 2026-08-11, by the maintainer, explicitly (commit `bf05bf8ec`)
- **Revoked**: 2026-09-16, under issue #718
- **Reason for revocation**: the first listed revocation criterion fired — *"a
  patched `image-size` is published → drop the waiver, upgrade"*

The waiver rested on a fact that was exact when it was written: `image-size@2.0.2`
was the latest published version and was itself the vulnerable one, so there was
nowhere to upgrade to.

That stopped being true on **2026-09-14**, when `image-size` 2.0.3 and then 2.0.4
were published. Neither carries GitHub release notes, which is why the change was
easy to miss — the advisories' own vulnerable range is `<=2.0.2`, so any version
above it is out of scope.

The upgrade was pinned by an `image-size` override until #1140, which removed it: no package of the tree resolves `image-size` any more, so the override targeted nothing.

#### The fix was verified in the code, not only in the semver range

GitHub still reports `first_patched_version: null` for both advisories, so the
range alone was not sufficient evidence. Both advisories describe an infinite
loop caused by a box offset that never advances. Comparing the published
tarballs of 2.0.2 and 2.0.4 shows the corresponding guards being added:

| file (2.0.4) | guard absent from 2.0.2 |
|---|---|
| `dist/esm/types/heif.js` | `const nextOffset = ispeBox.offset + ispeBox.size;` then `if (nextOffset <= currentOffset) throw new TypeError('Invalid HEIF')` |
| `dist/esm/types/heif.js` | `if (ispeBox.size < 20) throw new TypeError('Invalid HEIF')` |
| `dist/esm/types/jxl.js` | `if (jxlpBox.size < 12) throw new TypeError('Invalid JXL')` |
| `dist/esm/types/utils.js` | in `findBox`: `if (boxSize < BOX_HEADER_SIZE) { currentOffset += BOX_HEADER_SIZE; continue }` |

In 2.0.2 the HEIF loop ended on `currentOffset = ispeBox.offset + ispeBox.size`
with no lower bound on `size` — a zero-sized box left the offset where it was,
which is exactly the reported hang.

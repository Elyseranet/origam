# Security waivers

The pre-delivery policy requires **zero `high` or `critical` advisory** before a
feature merge or a release. A waiver suspends that rule for one specific
advisory, and only under the conditions below.

A waiver is not a way to make an alert quiet. It is a decision that the alert is
**not actionable** and that we accept a measured risk, in writing, with a date
and a way out. Anything that can be fixed is fixed instead.

## Reporting a vulnerability

Report a vulnerability **privately** through GitHub: on the repository, open
**Security > Report a vulnerability** (private vulnerability reporting). Do not open
a public issue or pull request for it.

## Rules

1. **Explicit approval by the maintainer.** Never granted by an agent or a
   contributor on their own initiative.
2. **Written justification**, including the dependency chain and an assessment
   of whether the vulnerable code is *reachable* in our usage.
3. **A remediation ticket**, so the waiver has an owner and an exit.
4. **A review date.** A waiver with no expiry becomes permanent by neglect.

The gate is `npm audit --audit-level=high` (CI, reference manager since #1954).
The pnpm and yarn legs of the CI (`other-managers`) run their own audit and are
blocking too:

| Manager | Audit command |
|---|---|
| npm (reference) | `npm audit --audit-level=high` |
| pnpm 9 | `pnpm audit --audit-level high` |
| yarn 4 | `yarn npm audit --all --recursive --severity high` |

The root `package.json` `overrides` is the source of truth. It is mirrored into
`pnpm.overrides` and `resolutions` (yarn), and the guard `overrides-parity`
fails when they drift. yarn cannot express an override scoped to a version
range: a `resolutions` key only applies to an identical descriptor. The
cases that need it are expressed as descriptor resolutions
(`"tar@npm:^7.4.0": "^8.0.0"`, the exact range `@mapbox/node-pre-gyp`
declares, and `"css-select@npm:^6.0.0": "^7.0.0"`, the range `svgo` declares). Other range-scoped overrides are not mirrored for yarn, which is why
the yarn audit is blocking: it is what keeps the yarn tree safe.
`npm audit` has **no ignore list**: an advisory it reports cannot be waived in
configuration, it must be fixed. Measured 2026-12-17 on `package-lock.json`:
`npm audit` exits 0 with `found 0 vulnerabilities` (all severities) and no
`ignoreGhsas` entry, and the npm bulk advisory endpoint returns `{}` for
`picomatch@4.0.7`, `braces@3.0.3` and `deepmerge@4.3.1`. The root
ignore list was removed with the switch; the sections below stay as the
written record of the risk assessment. A `pnpm audit` run by a pnpm user may
still list these three advisories, which pnpm reads from a different feed.

---

## Active waivers

Keep this list short by preference: a waiver is the fallback for what cannot be
fixed, not a way to close a ticket.

None since 2027-01-02.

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

### GHSA-fc5q-39xc-vjpf (`picomatch`), GHSA-vfj7-8cjw-p6xm (`braces`), GHSA-gcqx-w48m-w2h4 (`deepmerge`): withdrawn

- **Retired**: 2027-01-02. GitHub withdrew the three advisories: `picomatch` on
  2026-11-18 ("not a security issue"), `braces` on 2026-10-23 ("not a practically
  exploitable vulnerability"), `deepmerge` on 2026-11-16. Nothing is left to waive. Tickets #1370, #1070 and #1277.
- **Verified**: `gh api advisories/<id>` returns a `withdrawn_at` date; the npm bulk
  endpoint returns nothing for `picomatch@2.3.2`, `4.0.7` and `braces@3.0.3`, while
  the same call reports `minimist@1.2.0` (positive control).
- **Habit to keep**: at a review date, read `withdrawn_at`, not only
  `first_patched_version`. Both renewals of 2027-01-01 missed it.

### GHSA-g3hv-75wg-m249 (`minimatch`) and GHSA-3g3m-2fjr-6pw4 (`glob`)

- **Granted**: 2026-11-01 (#1301). **Revoked**: 2026-12-06 (#1070).
- **Reason**: the fixes (`minimatch >=11.0.1`, `glob >=13.0.7` / `>=14.0.2`) are already
  what the lockfile resolves, through the overrides `minimatch@9` / `minimatch@10` ->
  `^11.0.8` and `glob@13` -> `^14.0.6`: only `minimatch 11.0.10` and `glob 14.0.7`
  remain. The waiver described a state that had stopped being true.
- **Verified**: entries removed from `ignoreGhsas`, `pnpm audit` exit 0. Positive control:
  with the overrides re-pinned to `glob@13: 13.0.6` and `minimatch: 10.2.6`, `pnpm audit`
  exits 1 and returns both advisories; restored, exit 0.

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

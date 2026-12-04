import type { Component } from 'vue'

/*********************************************************
 * Bench test components (#1727, G3/G4)
 *
 * @description
 * One small component per case a JSON scene cannot express: a slot that
 * receives data (`#day="{ date, events }"`) or a prop that only takes a
 * function. A scene names one as `test:<FileName>` and passes its props as for
 * any instance; the fixture wraps the Origam component and supplies the slot or
 * the function.
 *
 * ⛔ Reached only through the `@bench-fixtures` alias of `vite.host.config.ts`,
 * which points here in `--mode bench` and at an empty stub otherwise — the
 * public playground build carries none of these.
 ********************************************************/
const modules = import.meta.glob<{ default: Component }>('./*.vue', { eager: true })

export const BENCH_FIXTURES: Record<string, Component> = Object.fromEntries(
    Object.entries(modules).map(([path, module]) => [path.replace(/^\.\/(.*)\.vue$/, '$1'), module.default])
)

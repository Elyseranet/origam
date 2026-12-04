import type { Component } from 'vue'

/** Public build: no bench test components (see `vite.host.config.ts`, alias `@bench-fixtures`). */
export const BENCH_FIXTURES: Record<string, Component> = {}

/** Public build: the DS keeps its default `import('shiki')`. */
export const BENCH_SHIKI_LOADER = undefined

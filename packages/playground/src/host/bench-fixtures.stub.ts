import type { Component } from 'vue'

/** Public build: no bench test components (see `vite.host.config.ts`, alias `@bench-fixtures`). */
export const BENCH_FIXTURES: Record<string, Component> = {}

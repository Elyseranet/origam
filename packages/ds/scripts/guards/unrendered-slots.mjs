#!/usr/bin/env node
/*
 * Guard: a slot offered by a component's type must be rendered by the component
 * (#2109) — a consumer's `<template #x>` otherwise displays nothing, silently.
 * Detector and its limits: `lib/unrendered-slots.mjs`.
 */
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { report, writeBaseline } from './lib/baseline.mjs'
import { listRepoFiles } from './lib/git-files.mjs'
import { slotsByInterface, unrenderedSlots } from './lib/unrendered-slots.mjs'

const require = createRequire(import.meta.url)
const ts = require('typescript')
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DS_ROOT = path.resolve(__dirname, '../..')
const REPO_ROOT = path.resolve(DS_ROOT, '../..')
const BASELINE_PATH = path.join(__dirname, 'baseline/unrendered-slots.json')

const interfaces = listRepoFiles(path.join(DS_ROOT, 'src/interfaces'), REPO_ROOT).filter(f => f.endsWith('.ts'))
const components = listRepoFiles(path.join(DS_ROOT, 'src/components'), REPO_ROOT).filter(f => f.endsWith('.vue'))
const config = ts.getParsedCommandLineOfConfigFile(path.join(DS_ROOT, 'tsconfig.json'), {}, {
    ...ts.sys,
    onUnRecoverableConfigFileDiagnostic: () => {}
})
const byInterface = slotsByInterface(ts, ts.createProgram(interfaces, { ...config.options, noEmit: true }), interfaces)

/* An empty scan or an unresolved type would read as a clean catalogue. */
if (!components.length || !byInterface.get('ITextFieldSlots')?.includes('prepend')) {
    console.log('⛔ unrendered-slots: nothing scanned or slot types unresolved, no verdict.')
    process.exit(1)
}

const ids = components.flatMap(file => unrenderedSlots(readFileSync(file, 'utf8'), byInterface)
    .map(slot => `${path.basename(file, '.vue')}#${slot}`)).sort()

if (process.argv.includes('--update-baseline')) {
    writeBaseline(BASELINE_PATH, ids)
    process.exit(0)
}

process.exit(report({
    guardName: 'unrendered-slots',
    baselinePath: BASELINE_PATH,
    currentIds: ids,
    fixHint: 'Render the slot, or remove it from the component\'s slot type.'
}))

#!/usr/bin/env node
/* Positive and negative controls for `unrendered-slots.mjs`. */
import assert from 'node:assert/strict'
import { unrenderedSlots } from './unrendered-slots.mjs'

const byInterface = new Map([['IXSlots', ['default', 'field', 'item.name']]])
const run = (template, script = '') => unrenderedSlots(
    `<template>${template}</template><script setup lang="ts">defineSlots<IXSlots>();${script}</script>`,
    byInterface
)

assert.deepEqual(run('<div/>'), ['default', 'field', 'item.name'])
assert.deepEqual(run('<div><slot/><slot name="field"/><slot name="item.name"/></div>'), [])
assert.deepEqual(run('<div v-if="a"><slot/></div>', "slots.field?.(); slots['item.name']?.()"), [])
assert.deepEqual(run('<div><slot :name="n"/></div>'), [])
assert.deepEqual(run('<div><slot/></div>', 'slots.fieldName(); if (slots.field) {}'), ['field', 'item.name'])
console.log('PASS — unrendered-slots self-test (5 cases)')

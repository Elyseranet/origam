<template>
  <origam-btn text="x"/>
  <origam-number-field
    :model-value="1"
    @increment="(value: number | null) => value"
  />
  <!-- @vue-expect-error a wrong prop type is still refused -->
  <origam-btn :disabled="{ no: 1 }"/>
  <!-- @vue-expect-error `to` keeps the vue-router type when the router is installed -->
  <origam-btn :to="12"/>
  <!-- @vue-expect-error a wrong event handler is still refused -->
  <origam-number-field @click:clear="(value: string) => value"/>
</template>

<script setup lang="ts">
  import { createOrigam } from 'origam'
  import { OrigamNumberField } from 'origam/components'
  import { OrigamBtn } from 'origam/components/Btn'
  import { createOrigamCore } from 'origam/core'

  defineExpose({ createOrigam, createOrigamCore })
</script>

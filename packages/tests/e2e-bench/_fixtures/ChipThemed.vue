<template>
    <origam-defaults-provider :defaults="{ 'origam-chip': { height: 28, paddingInline: 12 } }">
        <origam-chip text="A"/>
        <origam-chip text="A much longer chip text"/>
        <origam-chip
                text="Override"
                :height="36"
                :padding-inline="20"
        />
    </origam-defaults-provider>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1920 — a theme / provider `components['origam-chip']` block reaches
     * `height` and `paddingInline`; the third chip proves an instance prop wins.
     ********************************************************/

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

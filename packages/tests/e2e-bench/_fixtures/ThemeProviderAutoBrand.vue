<template>
    <div
            data-mode="dark"
            data-cy="auto-mode-host"
    >
        <!-- Stand-in for a registered brand: same shape as a runtime brand block. -->
        <component :is="'style'">
            html [data-theme="brand-x"] { --origam-color__text---primary: rgb(27, 17, 39); }
            html [data-theme="brand-x"][data-mode="dark"] { --origam-color__text---primary: rgb(240, 240, 240); }
        </component>
        <origam-theme-provider
                theme="brand-x"
                mode="auto"
                data-cy="auto-mode-brand"
        >
            <origam-btn
                    text="Brand auto button"
                    color="primary"
            />
        </origam-theme-provider>
        <origam-theme-provider
                theme="brand-x"
                mode="light"
                data-cy="light-mode-brand"
        >
            <origam-btn
                    text="Brand light button"
                    color="primary"
            />
        </origam-theme-provider>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The brand block is a `<style>` element, which is not on the native-element allowlist
     * (a `style` in a scene is a CSS-injection vector). Same Variant as `Prop — mode (auto
     * under a brand)` of the Histoire `OrigamThemeProvider` story (#1696).
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

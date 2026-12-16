<template>
    <div>
        <component :is="'style'">{{ brandCss }}</component>
        <div
                :data-theme="brandName"
                data-mode="light"
        >
            <origam-theme-provider
                    mode="dark"
                    data-cy="mode-only-dark"
            >
                <origam-btn text="Mode only dark"/>
            </origam-theme-provider>
            <origam-theme-provider
                    :theme="brandName"
                    mode="dark"
                    data-cy="explicit-dark"
            >
                <origam-btn text="Explicit dark"/>
            </origam-theme-provider>
        </div>
        <div
                :data-theme="brandName"
                data-mode="dark"
        >
            <origam-theme-provider
                    mode="light"
                    data-cy="mode-only-light"
            >
                <origam-btn text="Mode only light"/>
            </origam-theme-provider>
            <origam-theme-provider
                    :theme="brandName"
                    mode="light"
                    data-cy="explicit-light"
            >
                <origam-btn text="Explicit light"/>
            </origam-theme-provider>
        </div>
    </div>
</template>

<script setup lang="ts">
    import { provide } from 'vue'
    import { ORIGAM_THEME_DEFAULTS_KEY } from 'origam/consts'
    import { BRAND_CSS, BRAND_DEFAULTS, BRAND_NAME } from '../_support/theme-provider-brand'

    /*********************************************************
     * Global
     *
     * @description
     * #1910 — a provider given only `mode` under a brand ancestor must keep the
     * brand. Each mode-only provider sits next to its explicit twin
     * (`theme` + `mode`), which is the expected rendering. The brand CSS is a
     * `<style>` element, hence a fixture rather than a JSON scene.
     ********************************************************/
    defineSlots<Record<string, never>>()

    provide(ORIGAM_THEME_DEFAULTS_KEY, BRAND_DEFAULTS)

    const brandCss = BRAND_CSS
    const brandName = BRAND_NAME

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

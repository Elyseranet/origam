<template>
    <div style="display: flex; flex-direction: column; gap: 16px;" data-cy="btn-center-matrix">
        <div
                v-for="density in DENSITIES"
                :key="`block-${density.label}`"
                data-cy="btn-center-block-parent"
        >
            <template
                    v-for="size in SIZES"
                    :key="size.label"
            >
                <origam-btn
                        :size="size.value"
                        :density="density.value"
                        :text="`button ${size.label} / ${density.label}`"
                        data-center="single"
                />
                <origam-btn
                        href="#centre"
                        :size="size.value"
                        :density="density.value"
                        :text="`a ${size.label} / ${density.label}`"
                        data-center="single"
                />
            </template>
        </div>
        <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: flex-start;" data-cy="btn-center-flex-parent">
            <template
                    v-for="variant in VARIANTS"
                    :key="variant.label"
            >
                <origam-btn
                        :variant="variant.value"
                        :text="`button ${variant.label}`"
                        size="small"
                        data-center="single"
                />
                <origam-btn
                        href="#centre"
                        :variant="variant.value"
                        :text="`a ${variant.label}`"
                        size="small"
                        data-center="single"
                />
            </template>
            <origam-btn :height="60" text="button height 60" data-center="single"/>
            <origam-btn href="#centre" :height="60" text="a height 60" data-center="single"/>
        </div>
        <div data-cy="btn-center-edge-block">
            <origam-btn prepend-icon="mdi-home" append-icon="mdi-arrow-right" text="button icons" data-center="single"/>
            <origam-btn href="#centre" prepend-icon="mdi-home" append-icon="mdi-arrow-right" text="a icons" data-center="single"/>
            <origam-btn icon="mdi-home" size="small" data-center="single"/>
            <origam-btn href="#centre" icon="mdi-home" size="small" data-center="single"/>
            <origam-btn href="#centre" icon="mdi-home" size="x-large" density="compact" data-center="single"/>
            <origam-btn stacked prepend-icon="mdi-home" text="button stacked" data-center="single"/>
            <origam-btn href="#centre" stacked prepend-icon="mdi-home" text="a stacked" data-center="single"/>
            <origam-btn :loading="{ type: 'line' }" text="button line" data-center="single"/>
            <origam-btn href="#centre" :loading="{ type: 'line' }" text="a line" data-center="single"/>
            <origam-btn href="#centre" :loading="{ type: 'circular' }" text="a circular" data-center="single"/>
        </div>
        <div style="width: 200px;" data-cy="btn-center-narrow-parent">
            <origam-btn href="#centre" wrap text="a label long enough to wrap on two lines" data-cy="btn-center-wrap"/>
            <origam-btn href="#centre" block text="a block" data-center="single" data-cy="btn-center-block"/>
            <origam-btn block text="button block" data-center="single"/>
        </div>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `Layout — vertical centring (matrix)` of the Histoire story `OrigamBtn`,
     * template copied as it was (#1727, G3): 78 buttons are too many for a JSON
     * scene in a URL (Vite answers 431 past ~8 KB), and the `v-for` over the
     * size / density / variant lists is the Variant's own shape. The lists are the
     * ones of `stories/const`, which lot 4 deletes.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const SIZES = [
        { label: '(none)', value: undefined }, { label: 'X-Small', value: 'x-small' }, { label: 'Small', value: 'small' },
        { label: 'Default', value: 'default' }, { label: 'Large', value: 'large' }, { label: 'X-Large', value: 'x-large' }
    ]
    const DENSITIES = [
        { label: '(none)', value: undefined }, { label: 'Default', value: 'default' }, { label: 'Compact', value: 'compact' }, { label: 'Comfortable', value: 'comfortable' }
    ]
    const VARIANTS = [
        { label: '(none)', value: undefined }, { label: 'Flat', value: 'flat' }, { label: 'Elevated', value: 'elevated' }, { label: 'Tonal', value: 'tonal' },
        { label: 'Outlined', value: 'outlined' }, { label: 'Text', value: 'text' }, { label: 'Plain', value: 'plain' }, { label: 'Ghost', value: 'ghost' }
    ]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<template>
    <origam-otp-input-field
            data-cy="otp-slots"
            messages="hello"
    >
        <template #message="{message}">
            <em data-cy="mine-message">{{ message }}</em>
        </template>
        <template #details>
            <em data-cy="mine-details">details</em>
        </template>
    </origam-otp-input-field>

    <origam-otp-input-field>
        <template #field="{id}">
            <input
                    :id="id"
                    aria-label="Field slot"
                    data-cy="mine-field"
            >
        </template>
        <template #messages="{hasMessages}">
            <em data-cy="mine-messages">{{ hasMessages }}</em>
        </template>
    </origam-otp-input-field>

    <origam-chart-pyramid
            :series="PYRAMID"
            :animated="false"
            :height="300"
    >
        <template #slice-label="{category}">
            <tspan data-cy="mine-slice">{{ category }}!</tspan>
        </template>
    </origam-chart-pyramid>

    <origam-chart-sankey
            :series="SANKEY"
            :animated="false"
            :height="300"
    >
        <template #node-label="{name}">
            <tspan data-cy="mine-node">{{ name }}!</tspan>
        </template>
    </origam-chart-sankey>

    <origam-chart-treemap
            :series="TREEMAP"
            :animated="false"
            :height="300"
    >
        <template #tile-label="{name}">
            <tspan data-cy="mine-tile">{{ name }}!</tspan>
        </template>
    </origam-chart-treemap>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #2109 — OTP and chart slots that were typed but never rendered.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const PYRAMID = [{ name: 's', data: [{ x: 'Leads', y: 3 }, { x: 'Sales', y: 2 }] }]
    const SANKEY = [{ name: 's', data: [{ from: 'Web', to: 'Signup', value: 3 }] }]
    const TREEMAP = [{ name: 's', data: [{ name: 'Tech', value: 3 }, { name: 'Food', value: 2 }] }]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<template>
    <div style="padding: 24px;">
        <div style="height: 300px;"></div>

        <origam-dialog v-if="scenario === 'dialog' || scenario === 'stack'" v-model="open" title="Outer">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
            <template #content>
                <origam-dialog v-if="scenario === 'stack'" v-model="inner" title="Inner">
                    <template #activator="{ props: b }"><button v-bind="b" data-cy="inner-trigger">inner</button></template>
                    <template #content><p>inner body</p></template>
                </origam-dialog>
                <p v-else>body</p>
            </template>
        </origam-dialog>

        <origam-overlay v-if="scenario === 'overlay'" v-model="open">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
            <div style="background: #fff; padding: 24px;"><button>in</button></div>
        </origam-overlay>

        <template v-if="scenario === 'drawer'">
            <button data-cy="trigger" @click="open = true">open</button>
            <origam-drawer v-model="open" temporary aria-label="Nav"><button>one</button></origam-drawer>
        </template>

        <template v-if="scenario === 'palette'">
            <button data-cy="trigger" @click="open = true">open</button>
            <origam-command-palette v-model="open" :commands="commands"/>
        </template>

        <origam-menu v-if="scenario === 'menu'" v-model="open" :items="[{ title: 'Apple' }]">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
        </origam-menu>

        <origam-select v-if="scenario === 'select'" data-cy="trigger" label="Fruit" :items="['Apple']"/>

        <origam-tooltip v-if="scenario === 'tooltip'" v-model="open" text="tip">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
        </origam-tooltip>

        <origam-dialog v-if="scenario === 'mounted'" :model-value="true" title="Open on mount">
            <template #content><p>body</p></template>
        </origam-dialog>

        <div v-if="scenario === 'contained'" style="position: relative; height: 200px;">
            <origam-dialog :model-value="true" contained title="Embedded"/>
        </div>

        <div style="height: 3000px;"></div>
    </div>
</template>

<script setup lang="ts">
    /* Bench test component — #2052 */
    import { ref } from 'vue'

    defineProps<{ scenario: string }>()
    defineSlots<Record<string, never>>()

    const open = ref(false)
    const inner = ref(false)
    const commands = [{ id: 'a', label: 'Alpha' }]

    defineExpose({})
</script>

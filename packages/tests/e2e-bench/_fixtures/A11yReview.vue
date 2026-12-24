<template>
    <div style="padding: 24px; min-height: 600px;">
        <button data-cy="before">before</button>

        <origam-dialog v-if="scenario === 'trap'" v-model="open" title="Trap">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
            <template #content>
                <button data-cy="in1">one</button>
                <origam-list><origam-list-item title="row" @click="noop"/></origam-list>
                <button style="display: none;">hidden</button>
                <button style="visibility: hidden;">invisible</button>
            </template>
        </origam-dialog>

        <origam-dialog v-if="scenario === 'popup'" v-model="open" title="Popup">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
            <template #footer>
                <origam-menu :close-on-content-click="false">
                    <template #activator="{ props: a }"><button v-bind="a" data-cy="popup-trigger">popup</button></template>
                    <div style="background: #fff; padding: 12px;"><button data-cy="pop1">a</button><button data-cy="pop2">b</button></div>
                </origam-menu>
            </template>
        </origam-dialog>

        <origam-menu v-if="scenario === 'menu-buttons'" :close-on-content-click="false">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
            <div style="background: #fff; padding: 12px;"><button data-cy="pop1">a</button><button data-cy="pop2">b</button></div>
        </origam-menu>

        <template v-if="scenario === 'close-elsewhere'">
            <origam-dialog v-model="open" title="Contained" :scrim="false" :retain-focus="false">
                <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
                <template #content><button data-cy="in1">one</button></template>
            </origam-dialog>
        </template>

        <template v-if="scenario === 'from-menu'">
            <origam-menu :items="[{ title: 'Edit', onClick: show }]">
                <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">actions</button></template>
            </origam-menu>
            <origam-dialog v-model="open" title="From menu"><template #content><button data-cy="in1">one</button></template></origam-dialog>
        </template>

        <template v-if="scenario === 'from-palette'">
            <button data-cy="trigger" @click="palette = true">palette</button>
            <origam-command-palette v-model="palette" :commands="[{ id: 'e', label: 'Edit', perform: show }]"/>
            <origam-dialog v-model="open" title="From palette"><template #content><button data-cy="in1">one</button></template></origam-dialog>
        </template>

        <template v-if="scenario === 'unmount'">
            <button data-cy="trigger" @click="open = true; palette = kind === 'palette'">open</button>
            <origam-dialog v-if="open && kind === 'dialog'" :model-value="true" title="Unmounted">
                <template #content><button data-cy="in1" @click="open = false">remove</button></template>
            </origam-dialog>
            <origam-drawer v-if="open && kind === 'drawer'" :model-value="true" temporary aria-label="Nav">
                <button data-cy="in1" @click="open = false">remove</button>
            </origam-drawer>
            <origam-command-palette v-if="kind === 'palette' && !removed" v-model="palette" :commands="[{ id: 'x', label: 'Remove', perform: remove }]"/>
        </template>

        <keep-alive v-if="scenario === 'keepalive'">
            <origam-dialog v-if="shown && kind === 'dialog'" :model-value="true" title="Kept"><template #content><p>body</p></template></origam-dialog>
            <origam-drawer v-else-if="shown && kind === 'drawer'" :model-value="true" temporary aria-label="Nav"><p>body</p></origam-drawer>
            <origam-command-palette v-else-if="shown" :model-value="true" :commands="[{ id: 'x', label: 'X' }]"/>
        </keep-alive>

        <div v-if="scenario === 'inner-scroller'" data-cy="scroller" style="height: 200px; overflow: auto;">
            <origam-overlay :model-value="first" :scrim="false" persistent>
                <template #activator="{ props: a }"><button v-bind="a">a</button></template>
                <p>first</p>
            </origam-overlay>
            <origam-overlay :model-value="second" :scrim="false" persistent>
                <template #activator="{ props: a }"><button v-bind="a">b</button></template>
                <p>second</p>
            </origam-overlay>
            <div style="height: 1000px;"></div>
        </div>

        <button data-cy="after">after</button>
        <div style="height: 2000px;"></div>
    </div>
</template>

<script setup lang="ts">
    /* Bench test component — review of #2050-#2059 */
    import { ref } from 'vue'

    defineProps<{ scenario: string, kind?: string, shown?: boolean, first?: boolean, second?: boolean }>()
    defineSlots<Record<string, never>>()

    const open = ref(false)
    const palette = ref(false)
    const noop = () => {}
    const show = () => { open.value = true }
    const removed = ref(false)
    const remove = () => { removed.value = true }

    defineExpose({})
</script>
